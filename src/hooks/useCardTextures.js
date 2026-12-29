import { useCallback, useEffect, useRef, useState } from 'react';
import { createZipBlob, dataUrlToUint8Array } from '../utils/zip.js';
import { CR80_CANVAS_HEIGHT, CR80_CANVAS_WIDTH, injectPngPhysicalSize } from '../utils/pngDpi.js';

const imagePromiseCache = new Map();
const imageResolvedCache = new Map();

export const loadImageSafe = src => {
  if (!src) return Promise.resolve(null);
  if (imagePromiseCache.has(src)) return imagePromiseCache.get(src);

  const promise = new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      imageResolvedCache.set(src, img);
      resolve(img);
    };
    img.onerror = () => {
      imagePromiseCache.delete(src);
      imageResolvedCache.delete(src);
      resolve(null);
    };
    img.src = src;
  });

  if (imagePromiseCache.size > 40) {
    const oldestKey = imagePromiseCache.keys().next().value;
    if (oldestKey) {
      imagePromiseCache.delete(oldestKey);
      imageResolvedCache.delete(oldestKey);
    }
  }
  imagePromiseCache.set(src, promise);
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

export const useCardTextures = (template, data, assetUrls = {}, lanyardStyle = {}) => {
  const [urls, setUrls] = useState({ frontUrl: '', backUrl: '', strapUrl: '' });
  const [fontsTick, setFontsTick] = useState(0);
  const frontCanvasRef = useRef(null);
  const backCanvasRef = useRef(null);
  const strapCanvasRef = useRef(null);
  const latestUrlsRef = useRef(urls);
  latestUrlsRef.current = urls;

  const laceMode = lanyardStyle?.laceMode || 'school';
  const strapColor = lanyardStyle?.strapColor || template?.defaultLanyard?.strapColor || '#0b3b75';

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

    const effectiveSealUrl = assetUrls?.seal || template.defaultSealUrl || null;
    const srcByKey = Object.fromEntries(
      ASSET_KEYS.map(key => [key, key === 'seal' ? effectiveSealUrl : assetUrls?.[key] || null])
    );

    const schedulePaint = loadedAssets => {
      if (cancelled) return;
      if (frameId && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(frameId);
      }

      const paint = () => {
        if (cancelled) return;
        const width = template.width || CR80_CANVAS_WIDTH;
        const height = template.height || CR80_CANVAS_HEIGHT;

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

        let nextStrap = '';
        if (laceMode === 'custom' && assetUrls?.strapImage) {
          nextStrap = assetUrls.strapImage;
        } else if (laceMode === 'school' && typeof template.renderStrap === 'function') {
          if (!strapCanvasRef.current) strapCanvasRef.current = document.createElement('canvas');
          const strapCanvas = strapCanvasRef.current;
          const strapW = 840;
          const strapH = 192;
          if (strapCanvas.width !== strapW || strapCanvas.height !== strapH) {
            strapCanvas.width = strapW;
            strapCanvas.height = strapH;
          }
          const strapCtx = strapCanvas.getContext('2d');
          if (strapCtx) {
            strapCtx.clearRect(0, 0, strapW, strapH);
            template.renderStrap(strapCtx, data, loadedAssets, {
              width: strapW,
              height: strapH,
              strapColor
            });
            nextStrap = strapCanvas.toDataURL('image/png');
          }
        }

        setUrls(prev =>
          prev.frontUrl === nextFront && prev.backUrl === nextBack && prev.strapUrl === nextStrap
            ? prev
            : { frontUrl: nextFront, backUrl: nextBack, strapUrl: nextStrap }
        );
      };

      if (typeof requestAnimationFrame === 'function') {
        frameId = requestAnimationFrame(paint);
      } else {
        paint();
      }
    };

    // Paint immediately using already-resolved cached assets so the UI never blocks
    const immediateAssets = Object.fromEntries(
      ASSET_KEYS.map(key => [key, srcByKey[key] ? imageResolvedCache.get(srcByKey[key]) || null : null])
    );
    schedulePaint(immediateAssets);

    // Load any uncached images asynchronously and repaint once ready
    const pendingKeys = ASSET_KEYS.filter(key => srcByKey[key] && !imageResolvedCache.has(srcByKey[key]));
    if (pendingKeys.length > 0) {
      Promise.all(pendingKeys.map(async key => [key, await loadImageSafe(srcByKey[key])])).then(resolved => {
        if (cancelled) return;
        const merged = { ...immediateAssets, ...Object.fromEntries(resolved) };
        schedulePaint(merged);
      });
    }

    return () => {
      cancelled = true;
      if (frameId && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(frameId);
      }
    };
  }, [template, data, assetUrls, laceMode, strapColor, fontsTick]);

  const downloadFace = useCallback((side = 'front', filename) => {
    const href = side === 'back' ? latestUrlsRef.current.backUrl : latestUrlsRef.current.frontUrl;
    if (!href || typeof document === 'undefined') return;
    const rawBytes = dataUrlToUint8Array(href);
    const pngBytes = rawBytes ? injectPngPhysicalSize(rawBytes) : null;
    const useBlob = pngBytes && pngBytes !== rawBytes && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function';
    const objectUrl = useBlob ? URL.createObjectURL(new Blob([pngBytes], { type: 'image/png' })) : null;
    const link = document.createElement('a');
    link.href = objectUrl || href;
    link.download = filename || `student-id-${side}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (objectUrl) setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }, []);

  const downloadZip = useCallback((filename = 'student-id.zip') => {
    if (typeof document === 'undefined' || typeof URL === 'undefined') return;
    const { frontUrl: currentFront, backUrl: currentBack } = latestUrlsRef.current;
    const baseName = String(filename || 'student-id.zip').replace(/\.zip$/i, '') || 'student-id';
    const zipFilename = /\.zip$/i.test(filename) ? filename : `${baseName}.zip`;

    const files = [];
    const frontBytes = dataUrlToUint8Array(currentFront);
    if (frontBytes) files.push({ name: `${baseName}-front.png`, data: injectPngPhysicalSize(frontBytes) });
    const backBytes = dataUrlToUint8Array(currentBack);
    if (backBytes) files.push({ name: `${baseName}-back.png`, data: injectPngPhysicalSize(backBytes) });
    if (files.length === 0) return;

    const blob = createZipBlob(files);
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = zipFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }, []);

  return {
    frontUrl: urls.frontUrl,
    backUrl: urls.backUrl,
    strapUrl: urls.strapUrl,
    downloadFace,
    downloadZip
  };
};
