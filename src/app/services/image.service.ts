import { Injectable } from '@angular/core';
import { extractDocument, scanDocument } from 'scanic';
import type { CornerPoints } from 'scanic';

export interface PaperDetection {
  corners: CornerPoints;
  confident: boolean;   // true: safe enough to crop without asking
}

@Injectable({ providedIn: 'root' })
export class ImageService {

  // AI model files on your server. Put your own address here (keep the final /).
  private readonly ml = {
    assetBaseUrl: 'https://resource.webthinker.net/rayaschool/scripts/scanic-ml/'
  };

  /** Downloads the AI model early so the first photo is faster. */
  preload(): void {
    const blank = document.createElement('canvas');
    blank.width = blank.height = 64;
    scanDocument(blank, { detector: 'ml', ml: this.ml })
      .catch(error => console.error('Scanic preload failed:', error));
  }

  loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Image loading failed'));
      img.src = src;
    });
  }

  /**
   * Finds the 4 corners of the paper.
   * If detection fails, the corners of the whole photo are returned.
   */
  async detectCorners(img: HTMLImageElement): Promise<PaperDetection> {
    const w = img.naturalWidth;
    const h = img.naturalHeight;

    try {
      const result = await scanDocument(img, { detector: 'ml', ml: this.ml });

      if (result.success && result.corners) {
        const confident = (result.score ?? 0) >= 0.99
          && this.looksLikeSheet(result.corners, w, h)
          && await this.agreesWithMirrored(img, result.corners);

        // Move each corner outwards a little, so edge writing is not cut.
        const pad = Math.max(w, h) * 0.015;
        const { topLeft, topRight, bottomRight, bottomLeft } = result.corners;
        const move = (p: { x: number; y: number }, dx: number, dy: number) => ({
          x: Math.min(w, Math.max(0, p.x + dx * pad)),
          y: Math.min(h, Math.max(0, p.y + dy * pad))
        });

        return {
          confident,
          corners: {
            topLeft: move(topLeft, -1, -1),
            topRight: move(topRight, 1, -1),
            bottomRight: move(bottomRight, 1, 1),
            bottomLeft: move(bottomLeft, -1, 1)
          }
        };
      }
    } catch (error) {
      console.error('Paper detection failed:', error);
    }

    return {
      confident: false,
      corners: {
        topLeft: { x: 0, y: 0 },
        topRight: { x: w, y: 0 },
        bottomRight: { x: w, y: h },
        bottomLeft: { x: 0, y: h }
      }
    };
  }

  /** A real sheet: large enough, near-square corners, opposite sides similar. */
  private looksLikeSheet(c: CornerPoints, w: number, h: number): boolean {
    const p = [c.topLeft, c.topRight, c.bottomRight, c.bottomLeft];
    const length = (i: number, j: number) => Math.hypot(p[i].x - p[j].x, p[i].y - p[j].y);
    const similar = (a: number, b: number) => Math.min(a, b) / Math.max(a, b);

    let area = 0;
    let worstAngle = 0;

    for (let i = 0; i < 4; i++) {
      const prev = p[(i + 3) % 4];
      const cur = p[i];
      const next = p[(i + 1) % 4];
      area += cur.x * next.y - next.x * cur.y;

      const cos = ((prev.x - cur.x) * (next.x - cur.x) + (prev.y - cur.y) * (next.y - cur.y))
        / (length((i + 3) % 4, i) * length((i + 1) % 4, i));
      worstAngle = Math.max(worstAngle, Math.abs(Math.acos(cos) * 180 / Math.PI - 90));
    }

    return Math.abs(area) / 2 >= w * h * 0.3
      && worstAngle <= 7
      && similar(length(0, 1), length(3, 2)) >= 0.85
      && similar(length(0, 3), length(1, 2)) >= 0.85;
  }

  /** Second opinion: a mirrored copy of the photo must give the same corners. */
  private async agreesWithMirrored(img: HTMLImageElement, corners: CornerPoints): Promise<boolean> {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const context = canvas.getContext('2d')!;
    context.translate(w, 0);
    context.scale(-1, 1);
    context.drawImage(img, 0, 0);

    const second = (await scanDocument(canvas, { detector: 'ml', ml: this.ml })).corners;
    if (!second) return false;

    const pairs = [
      [corners.topLeft, second.topRight],
      [corners.topRight, second.topLeft],
      [corners.bottomRight, second.bottomLeft],
      [corners.bottomLeft, second.bottomRight]
    ];

    return pairs.every(([a, b]) =>
      Math.hypot(a.x - (w - b.x), a.y - b.y) <= Math.max(w, h) * 0.02);
  }

  /** Cuts out and straightens the area inside the corners. */
  async extractPage(img: HTMLImageElement, corners: CornerPoints): Promise<string> {
    const result = await extractDocument(img, corners, { output: 'canvas' });

    if (!result.success || !result.output) {
      throw new Error(result.message);
    }

    return (result.output as HTMLCanvasElement).toDataURL('image/jpeg', 0.95);
  }
}
