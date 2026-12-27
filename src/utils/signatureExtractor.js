const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const mix = (a, b, t) => a + (b - a) * t;

const computeLocalPaperGrid = (luma, width, height, gridCols, gridRows) => {
  const grid = new Float32Array(gridCols * gridRows);
  const cellW = width / gridCols;
  const cellH = height / gridRows;
  const hist = new Uint32Array(256);

  for (let gy = 0; gy < gridRows; gy++) {
    const y0 = Math.floor(gy * cellH);
    const y1 = Math.min(height, Math.ceil((gy + 1) * cellH));
    for (let gx = 0; gx < gridCols; gx++) {
      const x0 = Math.floor(gx * cellW);
      const x1 = Math.min(width, Math.ceil((gx + 1) * cellW));
      hist.fill(0);
      let count = 0;

      for (let y = y0; y < y1; y++) {
        const row = y * width;
        for (let x = x0; x < x1; x++) {
          const v = Math.round(clamp(luma[row + x], 0, 255));
          hist[v]++;
          count++;
        }
      }

      if (count === 0) {
        grid[gy * gridCols + gx] = 240;
        continue;
      }

      // 60th percentile luminance tracks local paper tone accurately while ignoring ink strokes (<40% area) and shadow edges
      const target = Math.floor(count * 0.6);
      let acc = 0;
      let paper = 240;
      for (let b = 0; b < 256; b++) {
        acc += hist[b];
        if (acc >= target) {
          paper = b;
          break;
        }
      }
      grid[gy * gridCols + gx] = Math.max(paper, 90);
    }
  }

  return grid;
};

const sampleBilinear = (grid, cols, rows, u, v) => {
  const gx = clamp(u * cols - 0.5, 0, cols - 1);
  const gy = clamp(v * rows - 0.5, 0, rows - 1);
  const x0 = Math.floor(gx);
  const y0 = Math.floor(gy);
  const x1 = Math.min(cols - 1, x0 + 1);
  const y1 = Math.min(rows - 1, y0 + 1);
  const tx = gx - x0;
  const ty = gy - y0;

  const top = mix(grid[y0 * cols + x0], grid[y0 * cols + x1], tx);
  const bottom = mix(grid[y1 * cols + x0], grid[y1 * cols + x1], tx);
  return mix(top, bottom, ty);
};

export const extractSignatureFromImageData = (imageData, options = {}) => {
  const { width, height, data } = imageData;
  const sensitivity = clamp(options.sensitivity ?? 0.55, 0, 1);
  const inkColor = options.inkColor || [18, 18, 18];
  const padding = options.padding ?? 10;

  const total = width * height;
  const luma = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    const p = i * 4;
    const origAlpha = data[p + 3];
    // Treat already-transparent pixels as bright paper so they stay transparent
    if (origAlpha < 20) {
      luma[i] = 255;
    } else {
      luma[i] = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
    }
  }

  const gridCols = Math.max(4, Math.min(16, Math.round(width / 16)));
  const gridRows = Math.max(4, Math.min(16, Math.round(height / 16)));
  const paperGrid = computeLocalPaperGrid(luma, width, height, gridCols, gridRows);

  const lowCut = mix(74, 28, sensitivity);
  const highCut = lowCut + mix(44, 24, sensitivity);
  const maxInkLuma = mix(150, 210, sensitivity);

  const out = new Uint8ClampedArray(total * 4);
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    const v = (y + 0.5) / height;
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const i = row + x;
      const p = i * 4;
      const origAlpha = data[p + 3];
      if (origAlpha < 20) {
        out[p + 3] = 0;
        continue;
      }

      const pxLuma = luma[i];
      if (pxLuma > maxInkLuma) {
        out[p + 3] = 0;
        continue;
      }

      const paper = sampleBilinear(paperGrid, gridCols, gridRows, (x + 0.5) / width, v);
      const darkness = paper - pxLuma;

      let alpha = 0;
      if (darkness > lowCut) {
        const t = clamp((darkness - lowCut) / Math.max(1, highCut - lowCut), 0, 1);
        // Smooth S-curve for crisp anti-aliased pen strokes
        const smooth = t * t * (3 - 2 * t);
        alpha = Math.round(smooth * origAlpha);
      }

      out[p] = inkColor[0];
      out[p + 1] = inkColor[1];
      out[p + 2] = inkColor[2];
      out[p + 3] = alpha;

      if (alpha > 24) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  const hasInk = maxX >= minX && maxY >= minY;
  const crop = hasInk
    ? {
        x: Math.max(0, minX - padding),
        y: Math.max(0, minY - padding),
        width: Math.min(width, maxX + padding + 1) - Math.max(0, minX - padding),
        height: Math.min(height, maxY + padding + 1) - Math.max(0, minY - padding)
      }
    : { x: 0, y: 0, width, height };

  return { width, height, data: out, crop, hasInk };
};

const loadSourceImage = src =>
  new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

export const extractSignatureFromDataUrl = async (rawDataUrl, options = {}) => {
  if (!rawDataUrl || typeof document === 'undefined') return null;
  const { removeBg = true, sensitivity = 0.55 } = options;
  if (!removeBg) return rawDataUrl;

  const img = await loadSourceImage(rawDataUrl);
  if (!img || !img.width || !img.height) return rawDataUrl;

  const maxDim = 960;
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));

  const workCanvas = document.createElement('canvas');
  workCanvas.width = w;
  workCanvas.height = h;
  const workCtx = workCanvas.getContext('2d');
  if (!workCtx) return rawDataUrl;

  workCtx.drawImage(img, 0, 0, w, h);
  const imageData = workCtx.getImageData(0, 0, w, h);
  const processed = extractSignatureFromImageData(imageData, { sensitivity });

  if (!processed.hasInk) return rawDataUrl;

  const processedData = workCtx.createImageData(w, h);
  processedData.data.set(processed.data);
  workCtx.putImageData(processedData, 0, 0);

  const outCanvas = document.createElement('canvas');
  outCanvas.width = Math.max(1, processed.crop.width);
  outCanvas.height = Math.max(1, processed.crop.height);
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) return workCanvas.toDataURL('image/png');

  outCtx.drawImage(
    workCanvas,
    processed.crop.x,
    processed.crop.y,
    processed.crop.width,
    processed.crop.height,
    0,
    0,
    outCanvas.width,
    outCanvas.height
  );

  return outCanvas.toDataURL('image/png');
};
