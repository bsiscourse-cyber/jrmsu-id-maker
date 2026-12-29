import { crc32 } from './zip.js';

// ISO/IEC 7810 ID-1 (CR80 standard PVC ID card): 53.98 mm x 85.60 mm (2.125 in x 3.375 in)
export const CR80_WIDTH_MM = 53.98;
export const CR80_HEIGHT_MM = 85.6;
export const CR80_CANVAS_WIDTH = 1024;
export const CR80_CANVAS_HEIGHT = 1624;

// Exact pixels-per-meter for 1024 px across 53.98 mm (~482 DPI)
export const CR80_PPM = Math.round(CR80_CANVAS_WIDTH / (CR80_WIDTH_MM / 1000));

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const hasPngSignature = bytes =>
  bytes &&
  bytes.length > 33 &&
  PNG_SIGNATURE.every((byte, idx) => bytes[idx] === byte);

/**
 * Injects or replaces the PNG `pHYs` chunk so print apps (Word, Photoshop, PVC ID drivers)
 * read the exact physical CR80 card size (53.98 mm x 85.60 mm).
 * Returns original bytes untouched if input is not a valid PNG binary.
 */
export const injectPngPhysicalSize = (pngBytes, ppmX = CR80_PPM, ppmY = ppmX) => {
  if (!hasPngSignature(pngBytes)) return pngBytes;

  // Build 21-byte pHYs chunk: length(4) + "pHYs"(4) + data(9) + crc(4)
  const physChunk = new Uint8Array(21);
  const physView = new DataView(physChunk.buffer);
  physView.setUint32(0, 9, false);
  physChunk[4] = 0x70; // p
  physChunk[5] = 0x48; // H
  physChunk[6] = 0x59; // Y
  physChunk[7] = 0x73; // s
  physView.setUint32(8, Math.max(1, Math.round(ppmX)), false);
  physView.setUint32(12, Math.max(1, Math.round(ppmY)), false);
  physChunk[16] = 1; // unit specifier: meters
  physView.setUint32(17, crc32(physChunk.subarray(4, 17)), false);

  // Strip any existing pHYs chunk and insert the new pHYs chunk right after IHDR
  const chunks = [pngBytes.subarray(0, 8)];
  let offset = 8;
  let inserted = false;

  while (offset + 12 <= pngBytes.length) {
    const view = new DataView(pngBytes.buffer, pngBytes.byteOffset + offset, 8);
    const length = view.getUint32(0, false);
    const type = String.fromCharCode(
      pngBytes[offset + 4],
      pngBytes[offset + 5],
      pngBytes[offset + 6],
      pngBytes[offset + 7]
    );
    const chunkEnd = offset + 12 + length;
    if (chunkEnd > pngBytes.length) return pngBytes;

    if (type !== 'pHYs') {
      chunks.push(pngBytes.subarray(offset, chunkEnd));
      if (type === 'IHDR' && !inserted) {
        chunks.push(physChunk);
        inserted = true;
      }
    }
    offset = chunkEnd;
  }

  if (!inserted) return pngBytes;

  const totalLength = chunks.reduce((sum, part) => sum + part.length, 0);
  const output = new Uint8Array(totalLength);
  let cursor = 0;
  for (const part of chunks) {
    output.set(part, cursor);
    cursor += part.length;
  }
  return output;
};
