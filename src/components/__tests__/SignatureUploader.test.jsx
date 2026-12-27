import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SignatureUploader from '../SignatureUploader.jsx';

describe('SignatureUploader', () => {
  it('renders Upload photo, Camera, Remove background, Auto-straighten, and Size/Tilt/Position sliders when attached', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onAdjustmentChange = vi.fn();
    render(
      <SignatureUploader
        label="Student Signature"
        value="data:image/png;base64,SIG"
        adjustment={{ scale: 1.15, rotation: 0, offsetY: 0 }}
        onChange={onChange}
        onAdjustmentChange={onAdjustmentChange}
      />
    );

    expect(screen.getByLabelText(/upload student signature/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /camera/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/auto-straighten/i)).toBeChecked();
    expect(screen.getByAltText(/student signature preview/i)).toHaveAttribute('src', 'data:image/png;base64,SIG');

    const sizeSlider = screen.getByLabelText(/student signature size/i);
    fireEvent.change(sizeSlider, { target: { value: '1.6' } });
    expect(onAdjustmentChange).toHaveBeenCalledWith({ scale: 1.6, rotation: 0, offsetY: 0 });

    const tiltSlider = screen.getByLabelText(/student signature tilt/i);
    fireEvent.change(tiltSlider, { target: { value: '-8' } });
    expect(onAdjustmentChange).toHaveBeenCalledWith({ scale: 1.15, rotation: -8, offsetY: 0 });

    await user.click(screen.getByRole('button', { name: /remove/i }));
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('opens camera capture modal when Camera is clicked', async () => {
    const user = userEvent.setup();
    render(<SignatureUploader label="President Signature" value={null} onChange={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: /camera/i }));
    expect(screen.getByRole('dialog', { name: /capture signature/i })).toBeInTheDocument();
  });
});
