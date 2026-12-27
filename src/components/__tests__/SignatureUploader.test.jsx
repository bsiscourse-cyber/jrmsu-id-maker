import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SignatureUploader from '../SignatureUploader.jsx';

describe('SignatureUploader', () => {
  it('renders Upload photo and Open camera actions and displays Remove BG badge when value exists', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SignatureUploader label="Student Signature" value="data:image/png;base64,SIG" onChange={onChange} />);

    expect(screen.getByLabelText(/upload student signature/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /camera/i })).toBeInTheDocument();
    expect(screen.getByAltText(/student signature preview/i)).toHaveAttribute('src', 'data:image/png;base64,SIG');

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
