import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PasscodeGate from '../PasscodeGate.jsx';

describe('PasscodeGate', () => {
  it('renders JRMSU logo, 4 numeric password inputs, rejects wrong passcode, supports Back, and unlocks on valid passcode', async () => {
    const user = userEvent.setup();
    const onUnlock = vi.fn();
    const onClose = vi.fn();
    render(<PasscodeGate open onUnlock={onUnlock} onClose={onClose} />);

    expect(screen.getByAltText(/jrmsu logo/i)).toHaveAttribute('src', './jrmsu-logo.png');

    const d1 = screen.getByLabelText(/passcode digit 1/i);
    const d2 = screen.getByLabelText(/passcode digit 2/i);
    const d3 = screen.getByLabelText(/passcode digit 3/i);
    const d4 = screen.getByLabelText(/passcode digit 4/i);

    for (const input of [d1, d2, d3, d4]) {
      expect(input).toHaveAttribute('type', 'password');
      expect(input).toHaveAttribute('inputmode', 'numeric');
      expect(input).toHaveAttribute('pattern', '[0-9]*');
    }

    const submitBtn = screen.getByRole('button', { name: /^submit$/i });
    expect(submitBtn).toBeDisabled();

    // Non-numeric input is ignored; typing 4 wrong digits auto-advances across boxes
    await user.type(d1, 'a1234');
    expect(d1).toHaveValue('1');
    expect(d2).toHaveValue('2');
    expect(d3).toHaveValue('3');
    expect(d4).toHaveValue('4');

    await user.click(submitBtn);
    expect(onUnlock).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(/incorrect passcode/i);
    expect(d1).toHaveValue('');

    // Back button closes the modal
    await user.click(screen.getByRole('button', { name: /^back$/i }));
    expect(onClose).toHaveBeenCalledTimes(1);

    // Entering valid 4-digit passcode unlocks
    await user.type(d1, String(1001 * 2));
    await user.click(submitBtn);
    expect(onUnlock).toHaveBeenCalledTimes(1);
  });
});
