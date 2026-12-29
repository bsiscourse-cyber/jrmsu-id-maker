import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App.jsx';
import { SESSION_UNLOCK_KEY } from '../utils/passcode.js';

describe('App integration', () => {
  let origGetContext;
  let origToDataURL;
  let origFetch;

  beforeEach(() => {
    origGetContext = HTMLCanvasElement.prototype.getContext;
    origToDataURL = HTMLCanvasElement.prototype.toDataURL;
    origFetch = globalThis.fetch;
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ value: 12 })
    });

    const gradient = { addColorStop: () => {} };
    const noopCtx = {
      font: '24px sans-serif',
      fillStyle: '#000',
      strokeStyle: '#000',
      lineWidth: 1,
      lineCap: 'butt',
      lineJoin: 'miter',
      textAlign: 'left',
      textBaseline: 'alphabetic',
      globalAlpha: 1,
      shadowColor: 'transparent',
      shadowBlur: 0,
      shadowOffsetY: 0,
      save: () => {},
      restore: () => {},
      beginPath: () => {},
      closePath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      quadraticCurveTo: () => {},
      bezierCurveTo: () => {},
      arc: () => {},
      ellipse: () => {},
      rect: () => {},
      clip: () => {},
      fill: () => {},
      stroke: () => {},
      translate: () => {},
      rotate: () => {},
      scale: () => {},
      setTransform: () => {},
      createLinearGradient: () => gradient,
      createRadialGradient: () => gradient,
      clearRect: () => {},
      fillRect: () => {},
      strokeRect: () => {},
      drawImage: () => {},
      measureText: text => ({ width: String(text).length * 14 }),
      fillText: () => {}
    };

    HTMLCanvasElement.prototype.getContext = vi.fn(type => (type === '2d' ? noopCtx : null));
    HTMLCanvasElement.prototype.toDataURL = vi.fn(() => 'data:image/png;base64,CARD_PREVIEW');
    sessionStorage.clear();
  });

  afterEach(() => {
    HTMLCanvasElement.prototype.getContext = origGetContext;
    HTMLCanvasElement.prototype.toDataURL = origToDataURL;
    globalThis.fetch = origFetch;
    sessionStorage.clear();
  });

  it('allows normal studio access and requires the valid passcode only when opening Settings', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Studio opens immediately without a passcode
    await waitFor(() => {
      expect(screen.getByAltText(/student id front preview/i)).toBeInTheDocument();
    });
    expect(screen.queryByLabelText(/^passcode$/i)).not.toBeInTheDocument();

    // Clicking Settings opens passcode prompt and keeps SettingsModal unmounted
    await user.click(screen.getByRole('button', { name: /settings/i }));
    expect(screen.getByLabelText(/passcode digit 1/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/president name/i)).not.toBeInTheDocument();

    // Wrong passcode auto-submits and keeps Settings locked
    await user.type(screen.getByLabelText(/passcode digit 1/i), '9999');
    expect(screen.getByRole('alert')).toHaveTextContent(/incorrect passcode/i);
    expect(screen.queryByLabelText(/president name/i)).not.toBeInTheDocument();

    // Correct passcode auto-unlocks and opens Settings immediately
    await user.type(screen.getByLabelText(/passcode digit 1/i), String(1001 * 2));

    expect(screen.queryByLabelText(/passcode digit 1/i)).not.toBeInTheDocument();
    expect(screen.getByLabelText(/president name/i)).toBeInTheDocument();
    expect(sessionStorage.getItem(SESSION_UNLOCK_KEY)).toBe('1');
  });

  it('syncs Front/Back switch between floating stage controls and sidebar, edits fields, resets, and falls back gracefully when WebGL is unavailable', async () => {
    const user = userEvent.setup();
    render(<App />);

    // WebGL is unavailable in jsdom -> clean 2D fallback image renders
    await waitFor(() => {
      expect(screen.getByAltText(/student id front preview/i)).toBeInTheDocument();
    });

    // Clicking Back on floating stage controls switches sidebar to Back inputs
    const stageBackBtn = screen.getByRole('button', { name: /^back$/i });
    await user.click(stageBackBtn);

    expect(screen.getByLabelText(/contact person/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByAltText(/student id back preview/i)).toBeInTheDocument();
    });

    // Switching back to Front from sidebar tabs restores Front inputs
    await user.click(screen.getByRole('tab', { name: /^front$/i }));
    const nameInput = screen.getByLabelText(/full name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'MARIA CLARA');
    expect(nameInput).toHaveValue('MARIA CLARA');

    // Open Settings -> auto-unlock with passcode -> edit President Name
    await user.click(screen.getByRole('button', { name: /settings/i }));
    await user.type(screen.getByLabelText(/passcode digit 1/i), String(1001 * 2));

    const presInput = screen.getByLabelText(/president name/i);
    await user.clear(presInput);
    await user.type(presInput, 'DR. NEW PRESIDENT');
    expect(presInput).toHaveValue('DR. NEW PRESIDENT');
    await user.click(screen.getByRole('button', { name: /close settings/i }));

    // Reset restores default data
    await user.click(screen.getByRole('button', { name: /reset/i }));
    expect(screen.getByLabelText(/full name/i)).toHaveValue('ROLDAN J. TURTOR');
  });

  it('downloads a zip named fullname-course.zip when clicking Download ZIP', async () => {
    HTMLCanvasElement.prototype.toDataURL = vi.fn(() => `data:image/png;base64,${btoa('CARD_PNG')}`);

    const origCreateObjectURL = URL.createObjectURL;
    const origRevokeObjectURL = URL.revokeObjectURL;
    URL.createObjectURL = vi.fn(() => 'blob:mock-zip');
    URL.revokeObjectURL = vi.fn();

    let downloadedName = '';
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () {
      downloadedName = this.download;
    });

    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByAltText(/student id front preview/i)).toBeInTheDocument();
    });

    const nameInput = screen.getByLabelText(/full name/i);
    const courseInput = screen.getByLabelText(/course/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'MARIA CLARA');
    await user.clear(courseInput);
    await user.type(courseInput, 'BSIT');

    await user.click(screen.getByRole('button', { name: /download zip/i }));

    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(downloadedName).toBe('maria-clara-bsit.zip');

    clickSpy.mockRestore();
    URL.createObjectURL = origCreateObjectURL;
    URL.revokeObjectURL = origRevokeObjectURL;
  });

  it('switches ID styles via the dropdown (including back to JRMSU Classic) while preserving student inputs', async () => {
    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByAltText(/student id front preview/i)).toBeInTheDocument();
    });

    const styleSelect = screen.getByLabelText(/id style/i);
    expect(styleSelect).toHaveValue('jrmsu-classic');

    const nameInput = screen.getByLabelText(/full name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'JUAN DELA CRUZ');

    await user.selectOptions(styleSelect, 'jrmsu-executive');
    expect(styleSelect).toHaveValue('jrmsu-executive');
    expect(nameInput).toHaveValue('JUAN DELA CRUZ');

    await user.selectOptions(styleSelect, 'jrmsu-obsidian');
    expect(styleSelect).toHaveValue('jrmsu-obsidian');
    expect(nameInput).toHaveValue('JUAN DELA CRUZ');

    await user.selectOptions(styleSelect, 'jrmsu-prestige');
    expect(styleSelect).toHaveValue('jrmsu-prestige');
    expect(nameInput).toHaveValue('JUAN DELA CRUZ');

    await user.selectOptions(styleSelect, 'jrmsu-classic');
    expect(styleSelect).toHaveValue('jrmsu-classic');
    expect(nameInput).toHaveValue('JUAN DELA CRUZ');
  });
});
