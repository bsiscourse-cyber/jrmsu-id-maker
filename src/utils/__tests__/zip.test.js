import { describe, expect, it } from 'vitest';
import {
  buildZipFilename,
  crc32,
  createZipBlob,
  createZipBytes,
  dataUrlToUint8Array
} from '../zip.js';

describe('zip utilities', () => {
  it('computes standard IEEE 802.3 CRC-32 checksum', () => {
    const bytes = new TextEncoder().encode('123456789');
    expect(crc32(bytes)).toBe(0xcbf43926);
  });

  it('builds fullname-course.zip filename and handles edge cases cleanly', () => {
    expect(buildZipFilename('ROLDAN J. TURTOR', 'BSIS')).toBe('roldan-j-turtor-bsis.zip');
    expect(buildZipFilename('Juan Dela Cruz', 'BS Computer Science')).toBe(
      'juan-dela-cruz-bs-computer-science.zip'
    );
    expect(buildZipFilename('Maria Clara', '')).toBe('maria-clara.zip');
    expect(buildZipFilename('', 'BSIT')).toBe('bsit.zip');
    expect(buildZipFilename('', '')).toBe('student-id.zip');
  });

  it('decodes base64 data URLs to Uint8Array and returns null on invalid input', () => {
    const dataUrl = `data:image/png;base64,${btoa('PNGDATA')}`;
    const bytes = dataUrlToUint8Array(dataUrl);
    expect(bytes).toBeInstanceOf(Uint8Array);
    expect(new TextDecoder().decode(bytes)).toBe('PNGDATA');

    expect(dataUrlToUint8Array('')).toBeNull();
    expect(dataUrlToUint8Array(null)).toBeNull();
    expect(dataUrlToUint8Array('not-a-data-url')).toBeNull();
    expect(dataUrlToUint8Array('data:image/png;base64,!!!invalid!!!')).toBeNull();
  });

  it('creates a valid PKZIP archive containing both front and back entries', () => {
    const frontData = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x01, 0x02]);
    const backData = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x03, 0x04, 0x05]);

    const zipBytes = createZipBytes([
      { name: 'roldan-j-turtor-bsis-front.png', data: frontData },
      { name: 'roldan-j-turtor-bsis-back.png', data: backData }
    ]);

    const view = new DataView(zipBytes.buffer, zipBytes.byteOffset, zipBytes.byteLength);

    // Local file header 1 signature
    expect(view.getUint32(0, true)).toBe(0x04034b50);
    // Compression method = 0 (STORE)
    expect(view.getUint16(8, true)).toBe(0);
    // CRC-32 of frontData
    expect(view.getUint32(14, true)).toBe(crc32(frontData));
    expect(view.getUint32(18, true)).toBe(frontData.length);
    expect(view.getUint32(22, true)).toBe(frontData.length);

    // End of central directory record (last 22 bytes)
    const eocdOffset = zipBytes.length - 22;
    expect(view.getUint32(eocdOffset, true)).toBe(0x06054b50);
    expect(view.getUint16(eocdOffset + 8, true)).toBe(2);
    expect(view.getUint16(eocdOffset + 10, true)).toBe(2);

    // Central directory signature at recorded offset
    const cdOffset = view.getUint32(eocdOffset + 16, true);
    expect(view.getUint32(cdOffset, true)).toBe(0x02014b50);

    // Blob creation wraps bytes with application/zip MIME type
    const blob = createZipBlob([
      { name: 'roldan-j-turtor-bsis-front.png', data: frontData },
      { name: 'roldan-j-turtor-bsis-back.png', data: backData }
    ]);
    expect(blob).toBeInstanceOf(Blob);
    expect(blob.type).toBe('application/zip');
    expect(blob.size).toBe(zipBytes.length);
  });
});
