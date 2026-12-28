import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { loadImageSafe, useCardTextures } from '../useCardTextures.js';

describe('loadImageSafe', () => {
  const OriginalImage = globalThis.Image;

  afterEach(() => {
    globalThis.Image = OriginalImage;
  });

  it('resolves to null for empty or missing src', async () => {
    expect(await loadImageSafe('')).toBeNull();
    expect(await loadImageSafe(null)).toBeNull();
    expect(await loadImageSafe(undefined)).toBeNull();
  });

  it('resolves to null instead of rejecting when an uploaded image fails to decode', async () => {
    class FailingImage {
      set src(_val) {
        queueMicrotask(() => this.onerror?.(new Error('decode error')));
      }
    }
    globalThis.Image = FailingImage;
    await expect(loadImageSafe('blob:broken-image')).resolves.toBeNull();
  });
});

describe('useCardTextures', () => {
  let origGetContext;
  let origToDataURL;

  beforeEach(() => {
    origGetContext = HTMLCanvasElement.prototype.getContext;
    origToDataURL = HTMLCanvasElement.prototype.toDataURL;
    HTMLCanvasElement.prototype.getContext = vi.fn(() => ({ clearRect: vi.fn() }));
    let counter = 0;
    HTMLCanvasElement.prototype.toDataURL = vi.fn(() => `data:image/png;base64,MOCK_${++counter}`);
  });

  afterEach(() => {
    HTMLCanvasElement.prototype.getContext = origGetContext;
    HTMLCanvasElement.prototype.toDataURL = origToDataURL;
  });

  it('renders front and back via template and updates URLs when data changes', async () => {
    const template = {
      id: 'test-tpl',
      width: 1024,
      height: 1440,
      renderFront: vi.fn(),
      renderBack: vi.fn()
    };

    const { result, rerender } = renderHook(
      ({ data }) => useCardTextures(template, data, {}),
      { initialProps: { data: { fullName: 'Juan' } } }
    );

    await waitFor(() => {
      expect(result.current.frontUrl).toMatch(/^data:image\/png;base64,/);
      expect(result.current.backUrl).toMatch(/^data:image\/png;base64,/);
    });

    const initialFrontUrl = result.current.frontUrl;
    expect(template.renderFront).toHaveBeenCalledWith(
      expect.any(Object),
      { fullName: 'Juan' },
      expect.any(Object),
      { width: 1024, height: 1440 }
    );

    rerender({ data: { fullName: 'Maria' } });

    await waitFor(() => {
      expect(result.current.frontUrl).not.toBe(initialFrontUrl);
    });
  });

  it('triggers a PNG anchor download via downloadFace', async () => {
    const template = {
      id: 'test-tpl',
      width: 1024,
      height: 1440,
      renderFront: vi.fn(),
      renderBack: vi.fn()
    };

    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    const { result } = renderHook(() => useCardTextures(template, { fullName: 'Juan' }, {}));

    await waitFor(() => {
      expect(result.current.frontUrl).toBeTruthy();
    });

    result.current.downloadFace('front', 'student-id-front.png');
    expect(clickSpy).toHaveBeenCalledTimes(1);
    clickSpy.mockRestore();
  });

  it('triggers a ZIP anchor download containing front and back PNGs via downloadZip', async () => {
    HTMLCanvasElement.prototype.toDataURL = vi.fn(() => `data:image/png;base64,${btoa('FAKE_PNG')}`);

    const template = {
      id: 'test-tpl',
      width: 1024,
      height: 1440,
      renderFront: vi.fn(),
      renderBack: vi.fn()
    };

    const origCreateObjectURL = URL.createObjectURL;
    const origRevokeObjectURL = URL.revokeObjectURL;
    let capturedBlob = null;
    URL.createObjectURL = vi.fn(blob => {
      capturedBlob = blob;
      return 'blob:zip-preview';
    });
    URL.revokeObjectURL = vi.fn();

    let downloadedName = '';
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () {
      downloadedName = this.download;
    });

    const { result } = renderHook(() => useCardTextures(template, { fullName: 'Juan' }, {}));

    await waitFor(() => {
      expect(result.current.frontUrl).toBeTruthy();
      expect(result.current.backUrl).toBeTruthy();
    });

    result.current.downloadZip('juan-dela-cruz-bsit.zip');

    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    expect(capturedBlob).toBeInstanceOf(Blob);
    expect(capturedBlob.type).toBe('application/zip');
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(downloadedName).toBe('juan-dela-cruz-bsit.zip');

    clickSpy.mockRestore();
    URL.createObjectURL = origCreateObjectURL;
    URL.revokeObjectURL = origRevokeObjectURL;
  });

  it('explicitly requests card webfonts via document.fonts.load so canvas repaints with loaded fonts', async () => {
    const loadSpy = vi.fn(() => Promise.resolve([]));
    const origFonts = document.fonts;
    Object.defineProperty(document, 'fonts', {
      configurable: true,
      value: {
        ready: Promise.resolve(),
        load: loadSpy,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      }
    });

    const template = {
      id: 'test-tpl',
      width: 1024,
      height: 1440,
      renderFront: vi.fn(),
      renderBack: vi.fn()
    };

    renderHook(() => useCardTextures(template, { fullName: 'Juan' }, {}));

    await waitFor(() => {
      expect(loadSpy).toHaveBeenCalled();
    });

    const loadedSpecs = loadSpy.mock.calls.map(call => call[0]).join(' ');
    expect(loadedSpecs).toContain('Libre Baskerville');
    expect(loadedSpecs).toContain('Plus Jakarta Sans');
    expect(loadedSpecs).toContain('UnifrakturMaguntia');

    Object.defineProperty(document, 'fonts', { configurable: true, value: origFonts });
  });
});
