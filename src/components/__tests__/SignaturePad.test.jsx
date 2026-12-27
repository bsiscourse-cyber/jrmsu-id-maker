import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SignaturePad from '../SignaturePad.jsx';

describe('SignaturePad', () => {
  it('renders drawing canvas, Clear button, and Upload signature control', () => {
    render(<SignaturePad value={null} onChange={vi.fn()} />);
    expect(screen.getByLabelText(/draw student signature/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /clear/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/upload signature/i)).toBeInTheDocument();
  });

  it('clears the signature when Clear is clicked', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SignaturePad value="data:image/png;base64,abc" onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: /clear/i }));
    expect(onChange).toHaveBeenCalledWith(null);
  });
});
