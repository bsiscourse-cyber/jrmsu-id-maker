import { useCallback, useEffect, useRef, useState } from 'react';

const imageCache = new Map();

export const loadImageSafe = src => {
  if (!src) return Promise.resolve(null);
  if (imageCache.has(src)) return imageCache.get(src);

  const promise = new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => {
      imageCache.delete(src);
      resolve(null);
    };
    img.src = src;
  });

  if (imageCache.size > 40) {
    const oldestKey = imageCache.keys().next().value;
    if (oldestKey) imageCache.delete(oldestKey);
  }
  imageCache.set(src, promise);
  return promise;
};

const ASSET_KEYS = [
  'photo',
  'seal',
  'studentSignature',
  'presidentSignature',
  'officialOneSignature',
  'officialTwoSignature'
];

const CARD_FONT_SPECS = [
  '400 32px "Libre Baskerville"',
  '700 36px "Libre Baskerville"',
  'italic 400 28px "Libre Baskerville"',
  '600 30px "Plus Jakarta Sans"',
  '700 38px "Plus Jakarta Sans"',
  '800 48px "Plus Jakarta Sans"',
  '400 36px "UnifrakturMaguntia"'
];

export const useCardTextures = (template, data, assetUrls = {}) => {
  const [urls, setUrls] = useState({ frontUrl: '', backUrl: '' });
  const [fontsTick, setFontsTick] = useState(0);
  const frontCanvasRef = useRef(null);
  const backCanvasRef = useRef(null);
  const latestUrlsRef = useRef(urls);
  latestUrlsRef.current = urls;

  useEffect(() => {
    let active = true;
    const fontSet = typeof document !== 'undefined' ? document.fonts : null;
    if (!fontSet) return undefined;

    const bump = () => {
      if (active) setFontsTick(t => t + 1);
    };

    if (typeof fontSet.load === 'function') {
      Promise.allSettled(CARD_FONT_SPECS.map(spec => fontSet.load(spec))).then(bump);
    }
    fontSet.ready?.then(bump);
    fontSet.addEventListener?.('loadingdone', bump);

    return () => {
      active = false;
      fontSet.removeEventListener?.('loadingdone', bump);
    };
  }, []);

  useEffect(() => {
    if (!template || typeof document === 'undefined') return undefined;
    let cancelled = false;
    let frameId = 0;

    const loadAllAssets = async () => {
      const entries = await Promise.all(
        ASSET_KEYS.map(async key => [key, await loadImageSafe(assetUrls?.[key])])
      );
      return Object.fromEntries(entries);
    };

    loadAllAssets().then(loadedAssets => {
      if (cancelled) return;
      const paint = () => {
        if (cancelled) return;
        const width = template.width || 1024;
        const height = template.height || 1440;

        if (!frontCanvasRef.current) frontCanvasRef.current = document.createElement('canvas');
        if (!backCanvasRef.current) backCanvasRef.current = document.createElement('canvas');

        const frontCanvas = frontCanvasRef.current;
        const backCanvas = backCanvasRef.current;
        if (frontCanvas.width !== width || frontCanvas.height !== height) {
          frontCanvas.width = width;
          frontCanvas.height = height;
        }
        if (backCanvas.width !== width || backCanvas.height !== height) {
          backCanvas.width = width;
          backCanvas.height = height;
        }

        const frontCtx = frontCanvas.getContext('2d');
        const backCtx = backCanvas.getContext('2d');
        if (!frontCtx || !backCtx) return;

        frontCtx.clearRect(0, 0, width, height);
        backCtx.clearRect(0, 0, width, height);

        template.renderFront(frontCtx, data, loadedAssets, { width, height });
        template.renderBack(backCtx, data, loadedAssets, { width, height });

        const nextFront = frontCanvas.toDataURL('image/png');
        const nextBack = backCanvas.toDataURL('image/png');

        setUrls(prev =>
          prev.frontUrl === nextFront && prev.backUrl === nextBack
            ? prev
            : { frontUrl: nextFront, backUrl: nextBack }
        );
      };

      if (typeof requestAnimationFrame === 'function') {
        frameId = requestAnimationFrame(paint);
      } else {
        paint();
      }
    });

    return () => {
      cancelled = true;
      if (frameId && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(frameId);
      }
    };
  }, [template, data, assetUrls, fontsTick]);

  const downloadFace = useCallback((side = 'front', filename) => {
    const href = side === 'back' ? latestUrlsRef.current.backUrl : latestUrlsRef.current.frontUrl;
    if (!href || typeof document === 'undefined') return;
    const link = document.createElement('a');
    link.href = href;
    link.download = filename || `student-id-${side}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  return {
    frontUrl: urls.frontUrl,
    backUrl: urls.backUrl,
    downloadFace
  };
};
