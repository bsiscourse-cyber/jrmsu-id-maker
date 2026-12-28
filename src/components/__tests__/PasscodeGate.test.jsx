import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PasscodeGate from '../PasscodeGate.jsx';

describe('PasscodeGate', () => {
  it('auto-submits after 4 digits, supports top-right close button, and unlocks on valid passcode', async () => {
    const user = userEvent.setup();
    const onUnlock = vi.fn();
    const onClose = vi.fn();
    render(<PasscodeGate open onUnlock={onUnlock} onClose={onClose} />);

    expect(screen.getByAltText(/jrmsu logo/i)).toHaveAttribute('src', './jrmsu-logo.png');
    expect(screen.queryByRole('button', { name: /^submit$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^back$/i })).not.toBeInTheDocument();

    const d1 = screen.getByLabelText(/passcode digit 1/i);
    const d2 = screen.getByLabelText(/passcode digit 2/i);
    const d3 = screen.getByLabelText(/passcode digit 3/i);
    const d4 = screen.getByLabelText(/passcode digit 4/i);

    for (const input of [d1, d2, d3, d4]) {
      expect(input).toHaveAttribute('type', 'password');
      expect(input).toHaveAttribute('inputmode', 'numeric');
      expect(input).toHaveAttribute('pattern', '[0-9]*');
    }

    // Typing 4 wrong digits auto-submits, shows error, and clears inputs
    await user.type(d1, 'a1234');
    expect(onUnlock).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(/incorrect passcode/i);
    expect(d1).toHaveValue('');
    expect(d4).toHaveValue('');

    // Top-right close button closes the modal
    await user.click(screen.getByRole('button', { name: /close passcode prompt/i }));
    expect(onClose).toHaveBeenCalledTimes(1);

    // Typing 4 valid digits auto-unlocks immediately
    await user.type(d1, String(1001 * 2));
    expect(onUnlock).toHaveBeenCalledTimes(1);
  });
});
