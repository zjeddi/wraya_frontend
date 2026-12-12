import { Injectable } from '@angular/core';

type Track = <T>(obj: T) => T;

@Injectable({ providedIn: 'root' })
export class ImageService {

  private cvPromise?: Promise<any>;

  private getOpenCv(): Promise<any> {
    if (!this.cvPromise) {
      this.cvPromise = (async () => {
        const module: any = await import('@techstark/opencv-js');
        let cv = module.default ?? module;

        if (cv && typeof cv.then === 'function') {
          cv = await cv;
        }

        if (cv.Mat) return cv;

        await new Promise<void>((resolve, reject) => {
          const timeout = setTimeout(
            () => reject(new Error('OpenCV initialization timeout')),
            30000
          );

          const previousCallback = cv.onRuntimeInitialized;

          cv.onRuntimeInitialized = () => {
            clearTimeout(timeout);
            previousCallback?.();
            resolve();
          };

          if (cv.Mat) {
            clearTimeout(timeout);
            resolve();
          }
        });

        return cv;
      })().catch(error => {
        this.cvPromise = undefined;
        throw error;
      });
    }

    return this.cvPromise;
  }

  /**
   * Crops a photo to the handwriting on the paper.
   * 1. Finds the outline of the paper (any background).
   * 2. Finds pen or pencil strokes inside that outline only.
   * 3. Crops to those strokes plus a margin (percent of the paper's long side).
   * If nothing reliable is found, the original image is returned.
   */
  async cropToHandwriting(imageSrc: string, marginPercent = 3): Promise<string> {
    const mats: any[] = [];
    const track: Track = obj => { mats.push(obj); return obj; };

    try {
      const cv = await this.getOpenCv();
      const img = await this.loadImage(imageSrc);

      // Work on a small copy; crop from the full-size image at the end.
      const scale = Math.min(1, 1200 / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
      const small = track(cv.imread(canvas));

      const paper = this.findPaper(cv, small, track);

      // Without a paper outline, continue only if paper fills the whole photo.
      if (!paper && !this.looksLikePaperEverywhere(cv, small, track)) return imageSrc;

      const area = paper
        ? cv.boundingRect(paper)
        : new cv.Rect(0, 0, small.cols, small.rows);

      const box = this.findHandwriting(cv, small, paper, area, track);
      if (!box) return imageSrc;

      const margin = Math.max(area.width, area.height) * marginPercent / 100;
      const left = Math.max(area.x, box.x1 - margin) / scale;
      const top = Math.max(area.y, box.y1 - margin) / scale;
      const right = Math.min(area.x + area.width, box.x2 + margin) / scale;
      const bottom = Math.min(area.y + area.height, box.y2 + margin) / scale;

      const output = document.createElement('canvas');
      output.width = Math.round(right - left);
      output.height = Math.round(bottom - top);
      output.getContext('2d')!.drawImage(img,
        left, top, right - left, bottom - top,
        0, 0, output.width, output.height);

      return output.toDataURL('image/jpeg', 0.95);

    } catch (error) {
      console.error('[Crop] Failed. Original retained:', error);
      return imageSrc;
    } finally {
      mats.reverse().forEach(m => m.delete());
    }
  }

  private loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Image loading failed'));
      img.src = src;
    });
  }

  // ---------------------------------------------------------------- paper

  /** Returns the convex outline of the paper, or null. */
  private findPaper(cv: any, image: any, track: Track): any {
    const rgb = track(new cv.Mat());
    cv.cvtColor(image, rgb, cv.COLOR_RGBA2RGB);
    const gray = track(new cv.Mat());
    cv.cvtColor(rgb, gray, cv.COLOR_RGB2GRAY);
    cv.GaussianBlur(gray, gray, new cv.Size(5, 5), 0);

    // Busy texture (carpet, fabric). Paper with writing stays far below this.
    const edges = track(new cv.Mat());
    cv.Canny(gray, edges, 15, 45);
    const busy = track(new cv.Mat());
    cv.boxFilter(edges, busy, cv.CV_8U, new cv.Size(41, 41));
    cv.threshold(busy, busy, 255 * 0.18, 255, cv.THRESH_BINARY);
    const thick = track(new cv.Mat());
    const k = track(cv.Mat.ones(7, 7, cv.CV_8U));
    cv.dilate(edges, thick, k);

    // No single test works in every light, so try three and keep the best.
    // 1: bright and not colourful, 2: bright, 3: low saturation (warm light).
    const colourless = track(new cv.Mat(image.rows, image.cols, cv.CV_8UC1));
    const saturationInv = track(new cv.Mat(image.rows, image.cols, cv.CV_8UC1));
    const px = rgb.data;
    for (let i = 0; i < colourless.data.length; i++) {
      const r = px[i * 3], g = px[i * 3 + 1], b = px[i * 3 + 2];
      const max = Math.max(r, g, b);
      const chroma = max - Math.min(r, g, b);
      colourless.data[i] = Math.max(0, gray.data[i] - chroma);
      saturationInv.data[i] = 255 - (max ? Math.round(chroma * 255 / max) : 0);
    }

    const kernel = track(cv.getStructuringElement(cv.MORPH_RECT, new cv.Size(9, 9)));
    const total = image.cols * image.rows;
    let paper: any = null;
    let paperSize = 0;

    for (const score of [colourless, gray, saturationInv]) {
      const mask = track(new cv.Mat());
      cv.threshold(score, mask, 0, 255, cv.THRESH_BINARY + cv.THRESH_OTSU);
      cv.morphologyEx(mask, mask, cv.MORPH_OPEN, kernel);
      cv.morphologyEx(mask, mask, cv.MORPH_CLOSE, kernel);

      const contours = track(new cv.MatVector());
      const hierarchy = track(new cv.Mat());
      cv.findContours(mask, contours, hierarchy, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE);

      let contour: any = null;
      let hull: any = null;
      let size = 0;

      for (let i = 0; i < contours.size(); i++) {
        const c = track(contours.get(i));
        const h = track(new cv.Mat());
        cv.convexHull(c, h);
        const area = cv.contourArea(h);
        if (area > size) { size = area; contour = c; hull = h; }
      }

      if (!hull || size <= paperSize || size < total * 0.2 || size > total * 0.98) continue;
      if (cv.contourArea(contour) / size < 0.85) continue;

      // A real paper border is a sharp edge. A shadow across the paper is not.
      if (this.edgeSupport(hull, thick) < 0.45) continue;

      // Reject outlines that take in carpet or other textured background.
      const inside = track(cv.Mat.zeros(image.rows, image.cols, cv.CV_8UC1));
      const polygons = track(new cv.MatVector());
      polygons.push_back(hull);
      cv.drawContours(inside, polygons, 0, new cv.Scalar(255), cv.FILLED);
      if (cv.mean(busy, inside)[0] / 255 > 0.05) continue;

      paper = hull;
      paperSize = size;
    }

    return paper;
  }

  /** Fraction of the outline (away from the photo frame) lying on an edge. */
  private edgeSupport(hull: any, edges: any): number {
    const d = hull.data32S;
    let hit = 0, total = 0;

    for (let i = 0; i < hull.rows; i++) {
      const j = (i + 1) % hull.rows;
      const ax = d[i * 2], ay = d[i * 2 + 1];
      const dx = d[j * 2] - ax, dy = d[j * 2 + 1] - ay;
      const steps = Math.ceil(Math.hypot(dx, dy) / 4);

      for (let s = 0; s < steps; s++) {
        const x = Math.round(ax + dx * s / steps);
        const y = Math.round(ay + dy * s / steps);
        if (x < 8 || y < 8 || x >= edges.cols - 8 || y >= edges.rows - 8) continue;
        total++;
        if (edges.ucharAt(y, x)) hit++;
      }
    }
    return total < 50 ? 0 : hit / total;
  }

  /** True when the outer ring of the photo is light, neutral and smooth. */
  private looksLikePaperEverywhere(cv: any, source: any, track: Track): boolean {
    const small = track(new cv.Mat());
    cv.resize(source, small, new cv.Size(300, Math.round(300 * source.rows / source.cols)),
      0, 0, cv.INTER_AREA);
    const gray = track(new cv.Mat());
    cv.cvtColor(small, gray, cv.COLOR_RGBA2GRAY);
    const edges = track(new cv.Mat());
    cv.Canny(gray, edges, 40, 120);

    const ring = Math.round(Math.min(small.cols, small.rows) * 0.06);
    const px = small.data;
    let total = 0, paper = 0, busy = 0;

    for (let y = 0; y < small.rows; y++) {
      for (let x = 0; x < small.cols; x++) {
        if (x >= ring && y >= ring && x < small.cols - ring && y < small.rows - ring) continue;
        const i = (y * small.cols + x) * 4;
        const max = Math.max(px[i], px[i + 1], px[i + 2]);
        const min = Math.min(px[i], px[i + 1], px[i + 2]);
        total++;
        if (max > 90 && max - min < 50) paper++;
        if (edges.ucharAt(y, x)) busy++;
      }
    }
    return paper / total > 0.9 && busy / total < 0.12;
  }

  // ---------------------------------------------------------------- ink

  /** Bounding box of the handwriting (in "image" pixels), or null. */
  private findHandwriting(cv: any, image: any, paper: any, area: any, track: Track) {
    const W = image.cols;
    const H = image.rows;

    const gray = track(new cv.Mat());
    cv.cvtColor(image, gray, cv.COLOR_RGBA2GRAY);
    cv.GaussianBlur(gray, gray, new cv.Size(3, 3), 0);

    // Black-hat keeps thin dark strokes and ignores shadows and lighting.
    const kernel = track(cv.getStructuringElement(cv.MORPH_ELLIPSE, new cv.Size(21, 21)));
    const strokes = track(new cv.Mat());
    cv.morphologyEx(gray, strokes, cv.MORPH_BLACKHAT, kernel);

    // Where writing is allowed: inside the paper, a little away from its border.
    const inside = track(cv.Mat.zeros(H, W, cv.CV_8UC1));
    if (paper) {
      const polygons = track(new cv.MatVector());
      polygons.push_back(paper);
      cv.drawContours(inside, polygons, 0, new cv.Scalar(255), cv.FILLED);
    } else {
      inside.setTo(new cv.Scalar(255));
    }
    const outline = track(inside.clone());
    const inset = Math.max(3, Math.round(Math.max(area.width, area.height) * 0.015));
    const insetKernel = track(cv.Mat.ones(inset * 2 + 1, inset * 2 + 1, cv.CV_8U));
    cv.erode(inside, inside, insetKernel, new cv.Point(-1, -1), 1,
      cv.BORDER_CONSTANT, new cv.Scalar(0));

    // The threshold follows the photo noise. It is low so pencil is kept.
    const histogram = new Array(256).fill(0);
    let count = 0;
    for (let i = 0; i < strokes.data.length; i++) {
      if (inside.data[i]) { histogram[strokes.data[i]]++; count++; }
    }
    let p75 = 0;
    for (let sum = 0; p75 < 255 && (sum += histogram[p75]) < count * 0.75; p75++);

    const ink = track(new cv.Mat());
    cv.threshold(strokes, ink, Math.min(25, Math.max(10, p75 * 3)), 255, cv.THRESH_BINARY);

    // Ignore everything beyond the paper outline.
    cv.bitwise_and(ink, outline, ink);

    // Remove ruled notebook lines (also tilted ones) before anything else,
    // otherwise they connect the words to the paper border.
    const found = track(new cv.Mat());
    cv.HoughLinesP(ink, found, 1, Math.PI / 360, 80, area.width * 0.25, 8);
    const l = found.data32S;
    for (let i = 0; i < l.length / 4; i++) {
      cv.line(ink, new cv.Point(l[i * 4], l[i * 4 + 1]),
        new cv.Point(l[i * 4 + 2], l[i * 4 + 3]), new cv.Scalar(0), 5);
    }

    // Drop every mark that reaches outside: paper edge, carpet, fingers.
    const labels = track(new cv.Mat());
    const n = cv.connectedComponents(ink, labels);
    const outside = new Uint8Array(n);
    const label = labels.data32S;
    for (let i = 0; i < label.length; i++) if (!inside.data[i]) outside[label[i]] = 1;
    for (let i = 0; i < label.length; i++) if (outside[label[i]]) ink.data[i] = 0;

    // Join nearby strokes and dots into words.
    const groupKernel = track(cv.getStructuringElement(cv.MORPH_RECT, new cv.Size(25, 11)));
    const groups = track(new cv.Mat());
    cv.dilate(ink, groups, groupKernel);

    const contours = track(new cv.MatVector());
    const hierarchy = track(new cv.Mat());
    cv.findContours(groups, contours, hierarchy, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE);

    const words: any[] = [];

    for (let i = 0; i < contours.size(); i++) {
      const contour = track(contours.get(i));
      const r = cv.boundingRect(contour);

      const roi = track(ink.roi(r));
      if (cv.countNonZero(roi) < 25) continue;        // speck
      if (r.width < 12 || r.height < 12) continue;    // hair, scratch
      words.push(r);
    }

    // A tiny mark far away from all real words is a stain or a stray dot.
    const isSmall = (r: any) => Math.max(r.width, r.height) < 60;
    const gap = (a: any, b: any) => Math.hypot(
      Math.max(0, a.x - b.x - b.width, b.x - a.x - a.width),
      Math.max(0, a.y - b.y - b.height, b.y - a.y - a.height));
    const large = words.filter(r => !isSmall(r));
    const kept = words.filter(r =>
      !isSmall(r) || !large.length || large.some(l => gap(r, l) < H * 0.1));

    let x1 = W, y1 = H, x2 = 0, y2 = 0;

    for (const r of kept) {
      x1 = Math.min(x1, r.x);
      y1 = Math.min(y1, r.y);
      x2 = Math.max(x2, r.x + r.width);
      y2 = Math.max(y2, r.y + r.height);
    }

    if (x2 - x1 < area.width * 0.05 || y2 - y1 < area.height * 0.02) return null;
    return { x1, y1, x2, y2 };
  }
}
