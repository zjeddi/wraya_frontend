export type Rotation = 0 | 90 | 180 | 270;

/**
 * Finds the photo on a plain page of any colour, straightens it, removes margins,
 * enhances it and returns a JPEG data URL. The photo keeps its own proportions.
 */
export async function polishPersonalPhoto(
  dataUrl: string,
  maxWidth = Infinity,
  maxHeight = Infinity,
  quality = 0.92,
  rotate: Rotation | 'auto' = 'auto' // clockwise
): Promise<string> {
  const img = new Image();
  img.src = dataUrl;
  await img.decode();

  const source = createCanvas(img.naturalWidth, img.naturalHeight);
  source.ctx.fillStyle = '#fff';
  source.ctx.fillRect(0, 0, img.naturalWidth, img.naturalHeight);
  source.ctx.drawImage(img, 0, 0);
  const photo = straighten(source.canvas, findPhoto(source.ctx, img.naturalWidth, img.naturalHeight));
  const turn = rotate === 'auto' ? detectRotation(photo) : rotate;
  const w = photo.width;
  const h = photo.height;

  // shrink to the limits if needed, never upscale
  const scale = Math.min(1, maxWidth / (turn % 180 ? h : w), maxHeight / (turn % 180 ? w : h));
  const drawW = Math.max(1, Math.round(w * scale));
  const drawH = Math.max(1, Math.round(h * scale));
  const outW = turn % 180 ? drawH : drawW;
  const outH = turn % 180 ? drawW : drawH;

  const out = createCanvas(outW, outH);
  out.ctx.imageSmoothingQuality = 'high';
  out.ctx.translate(outW / 2, outH / 2);
  out.ctx.rotate((turn * Math.PI) / 180);
  out.ctx.drawImage(photo, -drawW / 2, -drawH / 2, drawW, drawH);

  const pixels = out.ctx.getImageData(0, 0, outW, outH);
  autoLevels(pixels.data);
  sharpen(pixels.data, outW, outH, 0.35);
  out.ctx.putImageData(pixels, 0, 0);

  return out.canvas.toDataURL('image/jpeg', quality);
}

function createCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas 2D context not available');
  return { canvas, ctx };
}

interface PhotoRect {
  cx: number;
  cy: number;
  w: number;
  h: number;
  angle: number; // radians, tilt of the photo on the page
}

type Point = [number, number];

/** Most common colour in a ring around the image, and how noisy that colour is. */
function detectPage(data: Uint8ClampedArray, width: number, height: number) {
  const ring = Math.max(2, Math.round(Math.min(width, height) * 0.05));
  const samples: number[] = []; // pixel offsets
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (x < ring || y < ring || x >= width - ring || y >= height - ring) {
        samples.push((y * width + x) * 4);
      }
    }
  }

  const bins = new Map<number, number>();
  let bestKey = 0, bestCount = 0;
  for (const p of samples) {
    const key = ((data[p] >> 4) << 8) | ((data[p + 1] >> 4) << 4) | (data[p + 2] >> 4);
    const n = (bins.get(key) ?? 0) + 1;
    bins.set(key, n);
    if (n > bestCount) {
      bestCount = n;
      bestKey = key;
    }
  }

  const center = [(bestKey >> 8) * 16 + 8, ((bestKey >> 4) & 15) * 16 + 8, (bestKey & 15) * 16 + 8];
  const distance = (p: number, c: number[]) =>
    Math.max(Math.abs(data[p] - c[0]), Math.abs(data[p + 1] - c[1]), Math.abs(data[p + 2] - c[2]));

  // refine: average of the samples close to the dominant bin
  const near = samples.filter(p => distance(p, center) <= 10);
  const color = [0, 1, 2].map(c => near.reduce((sum, p) => sum + data[p + c], 0) / near.length);

  const deviations = near.map(p => distance(p, color)).sort((a, b) => a - b);
  const noise = deviations[Math.floor(deviations.length * 0.98)];
  const tolerance = Math.min(14, Math.max(7, noise + 4));

  return { isPage: (p: number) => distance(p, color) <= tolerance };
}

/**
 * Largest region that differs from the page colour AND is shaped like a rectangle.
 * Falls back to the whole image, so a normal photo is left as it is.
 */
function findPhoto(ctx: CanvasRenderingContext2D, width: number, height: number): PhotoRect {
  const data = ctx.getImageData(0, 0, width, height).data;
  const { isPage } = detectPage(data, width, height);

  const todo = new Uint8Array(width * height); // 1 = not page, not visited
  for (let i = 0; i < todo.length; i++) {
    if (!isPage(i * 4)) todo[i] = 1;
  }

  const stack = new Int32Array(width * height);
  let size = 0;
  const push = (i: number) => {
    if (todo[i]) {
      todo[i] = 0;
      stack[size++] = i;
    }
  };

  let best: PhotoRect = { cx: width / 2, cy: height / 2, w: width, h: height, angle: 0 };
  let bestCount = width * height * 0.02; // ignore anything smaller than 2%

  for (let start = 0; start < todo.length; start++) {
    if (!todo[start]) continue;
    push(start);
    let count = 0;
    const rows = new Map<number, [number, number]>(); // y -> [minX, maxX]

    while (size > 0) {
      const i = stack[--size];
      const px = i % width;
      const py = (i - px) / width;
      count++;
      const row = rows.get(py);
      if (!row) rows.set(py, [px, px]);
      else if (px < row[0]) row[0] = px;
      else if (px > row[1]) row[1] = px;
      if (px > 0) push(i - 1);
      if (px < width - 1) push(i + 1);
      if (py > 0) push(i - width);
      if (py < height - 1) push(i + width);
    }

    if (count <= bestCount) continue;

    const points: Point[] = [];
    let spanArea = 0; // area between the outline, holes included
    rows.forEach(([min, max], y) => {
      spanArea += max - min + 1;
      points.push([min, y], [min, y + 1], [max + 1, y], [max + 1, y + 1]);
    });

    const rect = minAreaRect(points);
    const area = rect.w * rect.h;
    // thin frames have few pixels; people or objects do not fill a rectangle
    if (count >= area * 0.3 && spanArea >= area * 0.85) {
      bestCount = count;
      best = rect;
    }
  }

  return best;
}

/** Smallest rotated rectangle around the points (convex hull + each hull edge). */
function minAreaRect(points: Point[]): PhotoRect {
  points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Point, a: Point, b: Point) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);

  const half = (list: Point[]) => {
    const hull: Point[] = [];
    for (const p of list) {
      while (hull.length > 1 && cross(hull[hull.length - 2], hull[hull.length - 1], p) <= 0) hull.pop();
      hull.push(p);
    }
    hull.pop();
    return hull;
  };
  const hull = [...half(points), ...half([...points].reverse())];

  let best: PhotoRect = { cx: 0, cy: 0, w: 0, h: 0, angle: 0 };
  let bestArea = Infinity;

  hull.forEach((a, i) => {
    const b = hull[(i + 1) % hull.length];
    let angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    // keep the correction within -45..45 degrees
    angle -= Math.round(angle / (Math.PI / 2)) * (Math.PI / 2);
    const cos = Math.cos(angle), sin = Math.sin(angle);

    let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
    for (const [x, y] of hull) {
      const u = x * cos + y * sin;
      const v = y * cos - x * sin;
      minU = Math.min(minU, u);
      maxU = Math.max(maxU, u);
      minV = Math.min(minV, v);
      maxV = Math.max(maxV, v);
    }

    const area = (maxU - minU) * (maxV - minV);
    if (area < bestArea) {
      bestArea = area;
      const u = (minU + maxU) / 2, v = (minV + maxV) / 2;
      best = { cx: u * cos - v * sin, cy: u * sin + v * cos, w: maxU - minU, h: maxV - minV, angle };
    }
  });

  return best;
}

/** Cuts the rectangle out of the source and turns it upright. */
function straighten(source: HTMLCanvasElement, rect: PhotoRect): HTMLCanvasElement {
  const tilted = Math.abs(rect.angle) > (0.4 * Math.PI) / 180;
  const inset = tilted ? 1 : 0; // hides the soft edge left by rotation
  const { canvas, ctx } = createCanvas(
    Math.max(1, Math.round(rect.w) - 2 * inset),
    Math.max(1, Math.round(rect.h) - 2 * inset)
  );
  ctx.imageSmoothingQuality = 'high';
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(tilted ? -rect.angle : 0);
  ctx.drawImage(source, -rect.cx, -rect.cy);
  return canvas;
}

/**
 * Head-and-shoulders photos: the body covers the bottom edge far more than the top.
 * Returns the clockwise turn that puts that edge at the bottom, or 0 if unsure.
 */
function detectRotation(photo: HTMLCanvasElement): Rotation {
  const { width, height } = photo;
  const ctx = photo.getContext('2d')!;
  const data = ctx.getImageData(0, 0, width, height).data;
  const { isPage: isBackdrop } = detectPage(data, width, height);

  const short = Math.min(width, height);
  const skip = Math.round(short * 0.03); // skip scan lines on the very edge
  const depth = Math.max(1, Math.round(short * 0.07));

  // share of non-backdrop pixels in a strip just inside one edge
  const covered = (x0: number, y0: number, w: number, h: number) => {
    let count = 0;
    for (let y = y0; y < y0 + h; y++) {
      for (let x = x0; x < x0 + w; x++) {
        if (!isBackdrop((y * width + x) * 4)) count++;
      }
    }
    return count / (w * h);
  };

  const across = width - 2 * skip;
  const down = height - 2 * skip;
  const bottom = covered(skip, height - skip - depth, across, depth);
  const right = covered(width - skip - depth, skip, depth, down);
  const top = covered(skip, skip, across, depth);
  const left = covered(skip, skip, depth, down);

  const sides: [number, number, Rotation][] = [
    [bottom, top, 0],
    [right, left, 90],
    [top, bottom, 180],
    [left, right, 270],
  ];
  const [score, opposite, turn] = sides.sort((a, b) => b[0] - b[1] - (a[0] - a[1]))[0];

  // only rotate when the evidence is clear
  return score > 0.6 && score - opposite > 0.35 ? turn : 0;
}

/** Gentle contrast stretch, same curve for all channels (no color shift). */
function autoLevels(data: Uint8ClampedArray, clip = 0.005) {
  const hist = new Array<number>(256).fill(0);
  for (let i = 0; i < data.length; i += 4) {
    hist[Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2])]++;
  }

  const limit = (data.length / 4) * clip;
  let low = 0, high = 255;
  for (let sum = hist[0]; sum <= limit && low < 255; sum += hist[++low]) {}
  for (let sum = hist[255]; sum <= limit && high > 0; sum += hist[--high]) {}

  low = Math.min(low, 40);
  high = Math.max(high, 215);

  for (let i = 0; i < data.length; i += 4) {
    for (let c = 0; c < 3; c++) {
      data[i + c] = ((data[i + c] - low) * 255) / (high - low); // auto-clamped
    }
  }
}

/** Light unsharp mask. */
function sharpen(data: Uint8ClampedArray, width: number, height: number, amount: number) {
  const src = data.slice();
  const row = width * 4;
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * row + x * 4;
      for (let c = i; c < i + 3; c++) {
        const avg = (src[c - 4] + src[c + 4] + src[c - row] + src[c + row]) / 4;
        data[c] = src[c] + amount * (src[c] - avg);
      }
    }
  }
}