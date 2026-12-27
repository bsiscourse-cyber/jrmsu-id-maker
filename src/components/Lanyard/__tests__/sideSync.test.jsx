import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { createBoundedImageCache, sideFromTurn, shouldFlipToSide, targetTurnForSide } from '../sideSync.js';
import Lanyard from '../Lanyard.jsx';

describe('Lanyard Front/Back sideSync helpers', () => {
  it('maps front and back sides to deterministic target turns', () => {
    expect(targetTurnForSide('front')).toBe(0);
    expect(targetTurnForSide('back')).toBe(Math.PI);
  });

  it('derives side from current turn angle', () => {
    expect(sideFromTurn(0)).toBe('front');
    expect(sideFromTurn(Math.PI)).toBe('back');
    expect(sideFromTurn(-Math.PI)).toBe('back');
  });

  it('does not trigger a flip when already facing the requested side', () => {
    expect(shouldFlipToSide(0, 'front')).toEqual({
      shouldFlip: false,
      nextTurn: 0,
      direction: -1
    });
    expect(shouldFlipToSide(Math.PI, 'back')).toEqual({
      shouldFlip: false,
      nextTurn: Math.PI,
      direction: 1
    });
  });

  it('computes clean flip direction and target turn when switching sides', () => {
    expect(shouldFlipToSide(0, 'back')).toEqual({
      shouldFlip: true,
      nextTurn: Math.PI,
      direction: 1
    });
    expect(shouldFlipToSide(Math.PI, 'front')).toEqual({
      shouldFlip: true,
      nextTurn: 0,
      direction: -1
    });
    expect(shouldFlipToSide(-Math.PI, 'front')).toEqual({
      shouldFlip: true,
      nextTurn: 0,
      direction: 1
    });
  });
});

describe('Lanyard bounded image cache', () => {
  it('evicts oldest entries beyond maxEntries so live data URL updates never leak memory', () => {
    const cache = createBoundedImageCache(3);
    cache.set('data:1', 'img1');
    cache.set('data:2', 'img2');
    cache.set('data:3', 'img3');
    cache.set('data:4', 'img4');
    cache.set('data:5', 'img5');

    expect(cache.size()).toBe(3);
    expect(cache.get('data:1')).toBeUndefined();
    expect(cache.get('data:2')).toBeUndefined();
    expect(cache.get('data:5')).toBe('img5');

    cache.clear();
    expect(cache.size()).toBe(0);
  });
});

describe('Lanyard graceful WebGL fallback', () => {
  it('mounts safely and invokes onWebGLError when WebGL is unavailable', () => {
    const onWebGLError = vi.fn();
    expect(() => render(<Lanyard side="front" onWebGLError={onWebGLError} />)).not.toThrow();
    expect(onWebGLError).toHaveBeenCalledTimes(1);
  });
});
