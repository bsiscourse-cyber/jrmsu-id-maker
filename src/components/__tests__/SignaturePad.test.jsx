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

  it('preserves signature preview across remounts and clears visually when value resets to null', () => {
    const dataUrl = 'data:image/png;base64,DRAWN_SIG';
    const { rerender, unmount } = render(<SignaturePad value={dataUrl} onChange={vi.fn()} />);

    expect(screen.getByAltText(/student signature/i)).toHaveAttribute('src', dataUrl);

    // Simulate switching Back -> Front -> Back (unmount + remount with same value)
    unmount();
    const remounted = render(<SignaturePad value={dataUrl} onChange={vi.fn()} />);
    expect(screen.getByAltText(/student signature/i)).toHaveAttribute('src', dataUrl);

    // Simulate external Reset setting value to null
    remounted.rerender(<SignaturePad value={null} onChange={vi.fn()} />);
    expect(screen.queryByAltText(/student signature/i)).not.toBeInTheDocument();
    expect(screen.getByText(/sign here/i)).toBeInTheDocument();
  });
});
