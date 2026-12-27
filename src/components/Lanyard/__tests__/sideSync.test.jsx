import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { sideFromTurn, shouldFlipToSide, targetTurnForSide } from '../sideSync.js';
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

describe('Lanyard graceful WebGL fallback', () => {
  it('mounts safely and invokes onWebGLError when WebGL is unavailable', () => {
    const onWebGLError = vi.fn();
    expect(() => render(<Lanyard side="front" onWebGLError={onWebGLError} />)).not.toThrow();
    expect(onWebGLError).toHaveBeenCalledTimes(1);
  });
});
