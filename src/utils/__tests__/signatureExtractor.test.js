import { describe, expect, it } from 'vitest';
import { extractSignatureFromImageData } from '../signatureExtractor.js';

const makePaperWithInk = (width, height, { shadedRight = false } = {}) => {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      // Paper background (bright on left, shadowed warm gray on right if shadedRight)
      const paper = shadedRight && x > width / 2 ? 175 : 242;
      const isInk = y >= 22 && y <= 26 && x >= 15 && x <= 45;
      const val = isInk ? 28 : paper;
      data[idx] = val;
      data[idx + 1] = val;
      data[idx + 2] = val;
      data[idx + 3] = 255;
    }
  }
  return { width, height, data };
};

describe('extractSignatureFromImageData', () => {
  it('removes white and shadowed paper backgrounds while keeping dark ink strokes opaque and auto-cropped', () => {
    const input = makePaperWithInk(64, 48, { shadedRight: true });
    const result = extractSignatureFromImageData(input, { sensitivity: 0.55 });

    expect(result.hasInk).toBe(true);
    // Paper corners should be completely transparent
    expect(result.data[3]).toBe(0);
    // Shaded paper pixel (x=55, y=5) should also be completely transparent
    const shadedPaperIdx = (5 * 64 + 55) * 4;
    expect(result.data[shadedPaperIdx + 3]).toBe(0);

    // Ink stroke pixel (x=30, y=24) should be opaque dark ink
    const inkIdx = (24 * 64 + 30) * 4;
    expect(result.data[inkIdx + 3]).toBeGreaterThan(200);
    expect(result.data[inkIdx]).toBeLessThan(40);

    // Auto-crop bounding box should tightly frame the ink (15..45, 22..26) + small padding
    expect(result.crop.x).toBeGreaterThanOrEqual(0);
    expect(result.crop.x).toBeLessThanOrEqual(15);
    expect(result.crop.width).toBeLessThan(64);
    expect(result.crop.height).toBeLessThan(48);
  });

  it('handles blank white paper without throwing and reports hasInk=false', () => {
    const data = new Uint8ClampedArray(32 * 32 * 4).fill(250);
    const result = extractSignatureFromImageData({ width: 32, height: 32, data });
    expect(result.hasInk).toBe(false);
    expect(result.crop).toEqual({ x: 0, y: 0, width: 32, height: 32 });
  });
});
