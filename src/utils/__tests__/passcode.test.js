import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { sha256Hex, verifyPasscode } from '../passcode.js';

describe('passcode utility', () => {
  it('computes standard FIPS 180-4 SHA-256 digest', () => {
    expect(sha256Hex('abc')).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
    );
  });

  it('accepts the configured passcode and rejects invalid values', () => {
    const valid = String(1001 * 2);
    expect(verifyPasscode(valid)).toBe(true);
    expect(verifyPasscode(` ${valid} `)).toBe(true);
    expect(verifyPasscode('0000')).toBe(false);
    expect(verifyPasscode('2001')).toBe(false);
    expect(verifyPasscode('')).toBe(false);
    expect(verifyPasscode(null)).toBe(false);
  });

  it('does not store the plaintext passcode in passcode.js', () => {
    const source = readFileSync(resolve(process.cwd(), 'src/utils/passcode.js'), 'utf8');
    expect(source).not.toContain(String(1001 * 2));
  });
});
