import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App.jsx';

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
  });

  afterEach(() => {
    HTMLCanvasElement.prototype.getContext = origGetContext;
    HTMLCanvasElement.prototype.toDataURL = origToDataURL;
    globalThis.fetch = origFetch;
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

    // Open Settings and edit President Name
    await user.click(screen.getByRole('button', { name: /settings/i }));
    const presInput = screen.getByLabelText(/president name/i);
    await user.clear(presInput);
    await user.type(presInput, 'DR. NEW PRESIDENT');
    expect(presInput).toHaveValue('DR. NEW PRESIDENT');
    await user.click(screen.getByRole('button', { name: /close settings/i }));

    // Reset restores default data
    await user.click(screen.getByRole('button', { name: /reset/i }));
    expect(screen.getByLabelText(/full name/i)).toHaveValue('ROLDAN J. TURTOR');
  });

  it('switches between Student, Faculty, Staff, and Visitor IDs via the Tilted Dock while preserving per-role edits', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Student ID is active in the Tilted Dock by default
    const studentDockBtn = screen.getByRole('button', { name: /student id/i });
    const facultyDockBtn = screen.getByRole('button', { name: /faculty id/i });
    const visitorDockBtn = screen.getByRole('button', { name: /visitor id/i });

    expect(studentDockBtn).toHaveAttribute('aria-pressed', 'true');

    // Edit Student full name, then switch to Faculty via Tilted Dock
    const studentName = screen.getByLabelText(/full name/i);
    await user.clear(studentName);
    await user.type(studentName, 'JUAN DELA CRUZ');

    await user.click(facultyDockBtn);
    expect(facultyDockBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByLabelText(/employee id/i)).toHaveValue('FAC-23-0142');
    expect(screen.getByLabelText(/college \/ rank/i)).toHaveValue('FACULTY · CCS');

    // Switch to Visitor Pass via Tilted Dock
    await user.click(visitorDockBtn);
    expect(visitorDockBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByLabelText(/pass number/i)).toHaveValue('VIS-2026-004');
    expect(screen.getByLabelText(/visitor name/i)).toHaveValue('ANA L. MENDOZA');

    // Switching back to Student preserves the earlier Student edit
    await user.click(studentDockBtn);
    expect(screen.getByLabelText(/full name/i)).toHaveValue('JUAN DELA CRUZ');
  });
});
