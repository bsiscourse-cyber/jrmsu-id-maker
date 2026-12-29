import { describe, expect, it } from 'vitest';
import { CR80_CANVAS_HEIGHT, CR80_CANVAS_WIDTH, CR80_PPM, injectPngPhysicalSize } from '../pngDpi.js';
import { crc32 } from '../zip.js';

const buildMinimalPng = () => {
  const sig = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  // Minimal IHDR (13 bytes)
  const ihdr = new Uint8Array(25);
  const ihdrView = new DataView(ihdr.buffer);
  ihdrView.setUint32(0, 13, false);
  ihdr.set([0x49, 0x48, 0x44, 0x52], 4); // IHDR
  ihdrView.setUint32(8, CR80_CANVAS_WIDTH, false);
  ihdrView.setUint32(12, CR80_CANVAS_HEIGHT, false);
  ihdr[16] = 8;
  ihdr[17] = 6;
  ihdrView.setUint32(21, crc32(ihdr.subarray(4, 21)), false);

  // Minimal IEND (0 bytes)
  const iend = new Uint8Array(12);
  const iendView = new DataView(iend.buffer);
  iendView.setUint32(0, 0, false);
  iend.set([0x49, 0x45, 0x4e, 0x44], 4); // IEND
  iendView.setUint32(8, crc32(iend.subarray(4, 8)), false);

  const out = new Uint8Array(sig.length + ihdr.length + iend.length);
  out.set(sig, 0);
  out.set(ihdr, sig.length);
  out.set(iend, sig.length + ihdr.length);
  return out;
};

describe('PNG CR80 physical size metadata', () => {
  it('defines exact CR80 aspect ratio (~1.5858) at 1024x1624', () => {
    const ratio = CR80_CANVAS_HEIGHT / CR80_CANVAS_WIDTH;
    expect(ratio).toBeCloseTo(85.6 / 53.98, 3);
    expect(CR80_PPM).toBeGreaterThan(18900);
    expect(CR80_PPM).toBeLessThan(19050);
  });

  it('injects a valid pHYs chunk with CR80 pixels-per-meter right after IHDR', () => {
    const raw = buildMinimalPng();
    const withPhys = injectPngPhysicalSize(raw);
    expect(withPhys.length).toBe(raw.length + 21);

    // pHYs starts immediately after signature (8) + IHDR (25) = offset 33
    const chunkType = String.fromCharCode(withPhys[37], withPhys[38], withPhys[39], withPhys[40]);
    expect(chunkType).toBe('pHYs');
    const view = new DataView(withPhys.buffer);
    expect(view.getUint32(41, false)).toBe(CR80_PPM);
    expect(view.getUint32(45, false)).toBe(CR80_PPM);
    expect(withPhys[49]).toBe(1); // meters
    expect(view.getUint32(50, false)).toBe(crc32(withPhys.subarray(37, 50)));
  });

  it('returns non-PNG inputs unchanged without throwing', () => {
    const fake = new Uint8Array([1, 2, 3, 4]);
    expect(injectPngPhysicalSize(fake)).toBe(fake);
  });
});
