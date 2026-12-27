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

      // 60th percentile tracks local paper tone accurately while ignoring ink strokes and shadow edges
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

const despeckleAlpha = (alphaMap, width, height) => {
  const cleaned = new Uint8ClampedArray(alphaMap);
  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const idx = row + x;
      if (alphaMap[idx] <= 24) continue;
      let neighbors = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= height) continue;
        const nrow = ny * width;
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          const nx = x + dx;
          if (nx < 0 || nx >= width) continue;
          if (alphaMap[nrow + nx] > 24) neighbors++;
        }
      }
      // Drop isolated single-pixel dust specks so they don't blow out the auto-crop bounds
      if (neighbors < 2) cleaned[idx] = 0;
    }
  }
  return cleaned;
};

const dilateAlpha = (alphaMap, width, height, boldness) => {
  if (boldness <= 0) return alphaMap;
  const radius = boldness >= 1.5 ? 2 : 1;
  const strength = clamp(boldness, 0, 2);
  const dilated = new Uint8ClampedArray(alphaMap.length);

  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      let best = alphaMap[row + x];
      for (let dy = -radius; dy <= radius; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= height) continue;
        const nrow = ny * width;
        for (let dx = -radius; dx <= radius; dx++) {
          const nx = x + dx;
          if (nx < 0 || nx >= width) continue;
          const dist = Math.hypot(dx, dy);
          if (dist === 0 || dist > radius + 0.25) continue;
          const weight = clamp(1 - (dist - 0.5) / (strength + 0.65), 0, 1);
          const candidate = Math.round(alphaMap[nrow + nx] * weight);
          if (candidate > best) best = candidate;
        }
      }
      dilated[row + x] = best;
    }
  }

  return dilated;
};

export const estimateSignatureAngle = (rgbaData, width, height) => {
  let sumW = 0;
  let sumX = 0;
  let sumY = 0;

  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const a = rgbaData[(row + x) * 4 + 3];
      if (a > 32) {
        const w = a / 255;
        sumW += w;
        sumX += w * x;
        sumY += w * y;
      }
    }
  }

  if (sumW < 20) return 0;
  const meanX = sumX / sumW;
  const meanY = sumY / sumW;

  let mu20 = 0;
  let mu02 = 0;
  let mu11 = 0;

  for (let y = 0; y < height; y++) {
    const dy = y - meanY;
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const a = rgbaData[(row + x) * 4 + 3];
      if (a > 32) {
        const w = a / 255;
        const dx = x - meanX;
        mu20 += w * dx * dx;
        mu02 += w * dy * dy;
        mu11 += w * dx * dy;
      }
    }
  }

  // Only deskew elongated horizontal signatures so tall/square monograms aren't rotated sideways
  const diff = mu20 - mu02;
  const root = Math.hypot(diff, 2 * mu11);
  const major = (mu20 + mu02 + root) / 2;
  const minor = Math.max(1e-6, (mu20 + mu02 - root) / 2);
  if (major / minor < 1.8 || mu20 <= mu02) return 0;

  const angleRad = 0.5 * Math.atan2(2 * mu11, diff);
  const angleDeg = (angleRad * 180) / Math.PI;
  if (Math.abs(angleDeg) > 28) return 0;
  return angleDeg;
};

const computeInkBounds = (rgbaData, width, height, padding = 10) => {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      if (rgbaData[(row + x) * 4 + 3] > 24) {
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

  return { hasInk, crop };
};

export const extractSignatureFromImageData = (imageData, options = {}) => {
  const { width, height, data } = imageData;
  const sensitivity = clamp(options.sensitivity ?? 0.62, 0, 1);
  const boldness = clamp(options.boldness ?? 0.9, 0, 2);
  const inkColor = options.inkColor || [16, 16, 16];
  const padding = options.padding ?? 8;

  const total = width * height;
  const luma = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    const p = i * 4;
    const origAlpha = data[p + 3];
    if (origAlpha < 20) {
      luma[i] = 255;
    } else {
      luma[i] = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
    }
  }

  const gridCols = Math.max(4, Math.min(16, Math.round(width / 16)));
  const gridRows = Math.max(4, Math.min(16, Math.round(height / 16)));
  const paperGrid = computeLocalPaperGrid(luma, width, height, gridCols, gridRows);

  const lowCut = mix(68, 22, sensitivity);
  const highCut = lowCut + mix(38, 18, sensitivity);
  const maxInkLuma = mix(155, 212, sensitivity);

  const rawAlpha = new Uint8ClampedArray(total);
  for (let y = 0; y < height; y++) {
    const v = (y + 0.5) / height;
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const i = row + x;
      const p = i * 4;
      const origAlpha = data[p + 3];
      if (origAlpha < 20) continue;

      const pxLuma = luma[i];
      if (pxLuma > maxInkLuma) continue;

      const paper = sampleBilinear(paperGrid, gridCols, gridRows, (x + 0.5) / width, v);
      const darkness = paper - pxLuma;

      if (darkness > lowCut) {
        const t = clamp((darkness - lowCut) / Math.max(1, highCut - lowCut), 0, 1);
        const smooth = t * t * (3 - 2 * t);
        // Punchy curve so thin, slightly pale ballpoint pen ink becomes rich and crisp
        const boosted = Math.pow(smooth, 0.58);
        rawAlpha[i] = Math.round(boosted * origAlpha);
      }
    }
  }

  const cleanedAlpha = despeckleAlpha(rawAlpha, width, height);
  const finalAlpha = dilateAlpha(cleanedAlpha, width, height, boldness);

  const out = new Uint8ClampedArray(total * 4);
  for (let i = 0; i < total; i++) {
    const a = finalAlpha[i];
    if (a > 0) {
      const p = i * 4;
      out[p] = inkColor[0];
      out[p + 1] = inkColor[1];
      out[p + 2] = inkColor[2];
      out[p + 3] = a;
    }
  }

  const { hasInk, crop } = computeInkBounds(out, width, height, padding);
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
  const { removeBg = true, sensitivity = 0.62, boldness = 0.9, autoStraighten = true } = options;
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
  const processed = extractSignatureFromImageData(imageData, { sensitivity, boldness });

  if (!processed.hasInk) return rawDataUrl;

  const processedData = workCtx.createImageData(w, h);
  processedData.data.set(processed.data);
  workCtx.putImageData(processedData, 0, 0);

  // First tight crop around ink
  const cropCanvas = document.createElement('canvas');
  cropCanvas.width = Math.max(1, processed.crop.width);
  cropCanvas.height = Math.max(1, processed.crop.height);
  const cropCtx = cropCanvas.getContext('2d');
  if (!cropCtx) return workCanvas.toDataURL('image/png');

  cropCtx.drawImage(
    workCanvas,
    processed.crop.x,
    processed.crop.y,
    processed.crop.width,
    processed.crop.height,
    0,
    0,
    cropCanvas.width,
    cropCanvas.height
  );

  if (!autoStraighten) {
    return cropCanvas.toDataURL('image/png');
  }

  // Estimate tilt on the tightly cropped ink and counter-rotate to straighten crooked ("tabingi") signatures
  const croppedImgData = cropCtx.getImageData(0, 0, cropCanvas.width, cropCanvas.height);
  const detectedAngle = estimateSignatureAngle(croppedImgData.data, cropCanvas.width, cropCanvas.height);

  if (Math.abs(detectedAngle) < 1.5) {
    return cropCanvas.toDataURL('image/png');
  }

  const rad = (-detectedAngle * Math.PI) / 180;
  const cos = Math.abs(Math.cos(rad));
  const sin = Math.abs(Math.sin(rad));
  const rotW = Math.ceil(cropCanvas.width * cos + cropCanvas.height * sin) + 16;
  const rotH = Math.ceil(cropCanvas.width * sin + cropCanvas.height * cos) + 16;

  const rotCanvas = document.createElement('canvas');
  rotCanvas.width = rotW;
  rotCanvas.height = rotH;
  const rotCtx = rotCanvas.getContext('2d');
  if (!rotCtx) return cropCanvas.toDataURL('image/png');

  rotCtx.translate(rotW / 2, rotH / 2);
  rotCtx.rotate(rad);
  rotCtx.drawImage(cropCanvas, -cropCanvas.width / 2, -cropCanvas.height / 2);

  // Final tight re-crop after deskew
  const finalImgData = rotCtx.getImageData(0, 0, rotW, rotH);
  const finalBounds = computeInkBounds(finalImgData.data, rotW, rotH, 8);
  if (!finalBounds.hasInk) return cropCanvas.toDataURL('image/png');

  const outCanvas = document.createElement('canvas');
  outCanvas.width = Math.max(1, finalBounds.crop.width);
  outCanvas.height = Math.max(1, finalBounds.crop.height);
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) return rotCanvas.toDataURL('image/png');

  outCtx.drawImage(
    rotCanvas,
    finalBounds.crop.x,
    finalBounds.crop.y,
    finalBounds.crop.width,
    finalBounds.crop.height,
    0,
    0,
    outCanvas.width,
    outCanvas.height
  );

  return outCanvas.toDataURL('image/png');
};
