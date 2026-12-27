import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EditorPanel from '../EditorPanel.jsx';
import StageControls from '../StageControls.jsx';
import { JRMSU_CLASSIC_TEMPLATE } from '../../templates/jrmsuClassic.js';

const baseProps = () => ({
  side: 'front',
  data: { ...JRMSU_CLASSIC_TEMPLATE.defaultData },
  assets: {},
  lanyardStyle: { ...JRMSU_CLASSIC_TEMPLATE.defaultLanyard },
  onSideChange: vi.fn(),
  onDataChange: vi.fn(),
  onAssetChange: vi.fn(),
  onLanyardChange: vi.fn(),
  onReset: vi.fn(),
  onDownload: vi.fn()
});

describe('EditorPanel', () => {
  it('shows Front inputs by default and switches to Back inputs when Back is selected', async () => {
    const user = userEvent.setup();
    const props = baseProps();
    const { rerender } = render(<EditorPanel {...props} />);

    expect(screen.getByLabelText(/id number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/course/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/contact person/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /back/i }));
    expect(props.onSideChange).toHaveBeenCalledWith('back');

    rerender(<EditorPanel {...props} side="back" />);
    expect(screen.getByLabelText(/contact person/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/draw student signature/i)).toBeInTheDocument();
  });

  it('keeps School & Officials and Card & Lanyard accordions collapsed by default and expands them on click', async () => {
    const user = userEvent.setup();
    render(<EditorPanel {...baseProps()} />);

    const schoolToggle = screen.getByRole('button', { name: /school & officials/i });
    const lanyardToggle = screen.getByRole('button', { name: /card & lanyard/i });
    expect(schoolToggle).toHaveAttribute('aria-expanded', 'false');
    expect(lanyardToggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(schoolToggle);
    expect(schoolToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByLabelText(/university name/i)).toBeInTheDocument();

    await user.click(lanyardToggle);
    expect(lanyardToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: /holographic/i })).toBeInTheDocument();
  });

  it('propagates edits, reset, and front/back download actions', async () => {
    const user = userEvent.setup();
    const props = baseProps();
    render(<EditorPanel {...props} />);

    const nameInput = screen.getByLabelText(/full name/i);
    await user.type(nameInput, 'X');
    expect(props.onDataChange).toHaveBeenCalledWith('fullName', `${props.data.fullName}X`);

    await user.click(screen.getByRole('button', { name: /reset/i }));
    expect(props.onReset).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: /download front/i }));
    expect(props.onDownload).toHaveBeenCalledWith('front');

    await user.click(screen.getByRole('button', { name: /download back/i }));
    expect(props.onDownload).toHaveBeenCalledWith('back');
  });
});

describe('StageControls', () => {
  it('marks active side and switches when clicked', async () => {
    const user = userEvent.setup();
    const onSideChange = vi.fn();
    render(<StageControls side="front" onSideChange={onSideChange} />);

    expect(screen.getByRole('button', { name: /^front$/i })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /^back$/i })).toHaveAttribute('aria-pressed', 'false');

    await user.click(screen.getByRole('button', { name: /^back$/i }));
    expect(onSideChange).toHaveBeenCalledWith('back');
  });
});
