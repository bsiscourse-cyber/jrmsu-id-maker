import { describe, expect, it } from 'vitest';
import { estimateSignatureAngle, extractSignatureFromImageData } from '../signatureExtractor.js';

const makePaperWithInk = (width, height, { shadedRight = false, faintBallpoint = false, straySpeck = false } = {}) => {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const paper = shadedRight && x > width / 2 ? 175 : 242;
      const isInk = y >= 22 && y <= 24 && x >= 15 && x <= 45;
      const isSpeck = straySpeck && x === 2 && y === 2;
      const inkVal = faintBallpoint ? 132 : 28;
      const val = isInk || isSpeck ? inkVal : paper;
      data[idx] = val;
      data[idx + 1] = val;
      data[idx + 2] = val;
      data[idx + 3] = 255;
    }
  }
  return { width, height, data };
};

const makeTiltedLine = (width, height, angleDeg) => {
  const data = new Uint8ClampedArray(width * height * 4).fill(245);
  const rad = (angleDeg * Math.PI) / 180;
  const cx = width / 2;
  const cy = height / 2;
  for (let t = -28; t <= 28; t += 0.5) {
    for (let dy = -1; dy <= 1; dy++) {
      const x = Math.round(cx + t * Math.cos(rad));
      const y = Math.round(cy + t * Math.sin(rad) + dy);
      if (x >= 0 && x < width && y >= 0 && y < height) {
        const idx = (y * width + x) * 4;
        data[idx] = 20;
        data[idx + 1] = 20;
        data[idx + 2] = 20;
        data[idx + 3] = 255;
      }
    }
  }
  return { width, height, data };
};

describe('extractSignatureFromImageData', () => {
  it('removes white and shadowed paper backgrounds while keeping dark ink strokes opaque and auto-cropped', () => {
    const input = makePaperWithInk(64, 48, { shadedRight: true });
    const result = extractSignatureFromImageData(input, { sensitivity: 0.55 });

    expect(result.hasInk).toBe(true);
    expect(result.data[3]).toBe(0);
    const shadedPaperIdx = (5 * 64 + 55) * 4;
    expect(result.data[shadedPaperIdx + 3]).toBe(0);

    const inkIdx = (23 * 64 + 30) * 4;
    expect(result.data[inkIdx + 3]).toBeGreaterThan(200);
    expect(result.data[inkIdx]).toBeLessThan(40);

    expect(result.crop.x).toBeGreaterThanOrEqual(0);
    expect(result.crop.x).toBeLessThanOrEqual(15);
    expect(result.crop.width).toBeLessThan(64);
    expect(result.crop.height).toBeLessThan(48);
  });

  it('boosts faint ballpoint pen ink and thickens strokes when boldness > 0', () => {
    const input = makePaperWithInk(64, 48, { faintBallpoint: true });
    const thin = extractSignatureFromImageData(input, { sensitivity: 0.6, boldness: 0 });
    const bold = extractSignatureFromImageData(input, { sensitivity: 0.6, boldness: 1 });

    // Faint ballpoint center stroke should become strong opaque ink
    const centerIdx = (23 * 64 + 30) * 4;
    expect(bold.data[centerIdx + 3]).toBeGreaterThan(210);

    // Adjacent row (y=21, 1px above stroke) should gain ink weight with boldness=1 compared to boldness=0
    const adjacentIdx = (21 * 64 + 30) * 4;
    expect(bold.data[adjacentIdx + 3]).toBeGreaterThan(thin.data[adjacentIdx + 3]);
  });

  it('ignores isolated single-pixel corner dust specks when computing auto-crop box', () => {
    const input = makePaperWithInk(64, 48, { straySpeck: true });
    const result = extractSignatureFromImageData(input, { sensitivity: 0.55, padding: 4 });
    expect(result.crop.x).toBeGreaterThan(5);
    expect(result.crop.y).toBeGreaterThan(10);
  });

  it('estimates tilt angle for a crooked signature so auto-straighten can deskew it', () => {
    const tilted = makeTiltedLine(80, 60, 14);
    const extracted = extractSignatureFromImageData(tilted, { sensitivity: 0.6, boldness: 0 });
    const angleDeg = estimateSignatureAngle(extracted.data, extracted.width, extracted.height);
    expect(angleDeg).toBeGreaterThan(10);
    expect(angleDeg).toBeLessThan(18);
  });

  it('handles blank white paper without throwing and reports hasInk=false', () => {
    const data = new Uint8ClampedArray(32 * 32 * 4).fill(250);
    const result = extractSignatureFromImageData({ width: 32, height: 32, data });
    expect(result.hasInk).toBe(false);
    expect(result.crop).toEqual({ x: 0, y: 0, width: 32, height: 32 });
  });
});
