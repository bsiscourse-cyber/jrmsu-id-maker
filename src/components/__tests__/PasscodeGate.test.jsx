import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PasscodeGate from '../PasscodeGate.jsx';

describe('PasscodeGate', () => {
  it('shows an error on wrong passcode and unlocks on the valid passcode', async () => {
    const user = userEvent.setup();
    const onUnlock = vi.fn();
    render(<PasscodeGate onUnlock={onUnlock} />);

    const input = screen.getByLabelText(/^passcode$/i);
    const submitBtn = screen.getByRole('button', { name: /unlock studio/i });

    expect(input).toHaveAttribute('type', 'password');
    expect(submitBtn).toBeDisabled();

    // Wrong passcode
    await user.type(input, '1234');
    await user.click(submitBtn);
    expect(onUnlock).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent(/incorrect passcode/i);

    // Show/hide toggle works
    await user.click(screen.getByRole('button', { name: /show passcode/i }));
    expect(input).toHaveAttribute('type', 'text');

    // Correct passcode
    await user.clear(input);
    await user.type(input, String(1001 * 2));
    await user.click(submitBtn);
    expect(onUnlock).toHaveBeenCalledTimes(1);
  });
});
