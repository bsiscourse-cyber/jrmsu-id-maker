import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EditorPanel from '../EditorPanel.jsx';
import SettingsModal from '../SettingsModal.jsx';
import StageControls from '../StageControls.jsx';
import { JRMSU_CLASSIC_TEMPLATE } from '../../templates/jrmsuClassic.js';
import { TEMPLATES } from '../../templates/index.js';

const baseProps = () => ({
  templateId: 'jrmsu-executive',
  templateName: 'JRMSU Executive',
  templates: TEMPLATES,
  side: 'front',
  data: { ...JRMSU_CLASSIC_TEMPLATE.defaultData },
  assets: {},
  onTemplateChange: vi.fn(),
  onSideChange: vi.fn(),
  onDataChange: vi.fn(),
  onAssetChange: vi.fn(),
  onOpenSettings: vi.fn(),
  onReset: vi.fn(),
  onDownload: vi.fn(),
  onDownloadZip: vi.fn()
});

describe('EditorPanel', () => {
  it('shows minimal student Front inputs and switches cleanly to Back inputs with Signature Uploader', async () => {
    const user = userEvent.setup();
    const props = baseProps();
    const { rerender } = render(<EditorPanel {...props} />);

    expect(screen.getByLabelText(/id number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/course/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/president name/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /back/i }));
    expect(props.onSideChange).toHaveBeenCalledWith('back');

    rerender(<EditorPanel {...props} side="back" />);
    expect(screen.getByLabelText(/contact person/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/upload student signature/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /camera/i })).toBeInTheDocument();
  });

  it('triggers Settings drawer, edits, reset, and front/back download actions', async () => {
    const user = userEvent.setup();
    const props = baseProps();
    render(<EditorPanel {...props} />);

    await user.click(screen.getByRole('button', { name: /settings/i }));
    expect(props.onOpenSettings).toHaveBeenCalledTimes(1);

    const nameInput = screen.getByLabelText(/full name/i);
    await user.type(nameInput, 'X');
    expect(props.onDataChange).toHaveBeenCalledWith('fullName', `${props.data.fullName}X`);

    await user.click(screen.getByRole('button', { name: /reset/i }));
    expect(props.onReset).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: /download front/i }));
    expect(props.onDownload).toHaveBeenCalledWith('front');

    await user.click(screen.getByRole('button', { name: /download back/i }));
    expect(props.onDownload).toHaveBeenCalledWith('back');

    await user.click(screen.getByRole('button', { name: /download zip/i }));
    expect(props.onDownloadZip).toHaveBeenCalledTimes(1);
  });

  it('provides an ID Style dropdown to switch between premium styles and JRMSU Classic', async () => {
    const user = userEvent.setup();
    const props = baseProps();
    render(<EditorPanel {...props} />);

    const styleSelect = screen.getByLabelText(/id style/i);
    expect(styleSelect).toHaveValue('jrmsu-executive');

    await user.selectOptions(styleSelect, 'jrmsu-classic');
    expect(props.onTemplateChange).toHaveBeenCalledWith('jrmsu-classic');

    await user.selectOptions(styleSelect, 'jrmsu-obsidian');
    expect(props.onTemplateChange).toHaveBeenCalledWith('jrmsu-obsidian');
  });
});

describe('SettingsModal', () => {
  it('exposes Officials (names, titles, signatures with Remove BG), About ID labels, and Card & Lace controls', async () => {
    const user = userEvent.setup();
    const onDataChange = vi.fn();
    const onLanyardChange = vi.fn();

    render(
      <SettingsModal
        open
        template={JRMSU_CLASSIC_TEMPLATE}
        data={{ ...JRMSU_CLASSIC_TEMPLATE.defaultData }}
        assets={{}}
        lanyardStyle={{ ...JRMSU_CLASSIC_TEMPLATE.defaultLanyard }}
        onDataChange={onDataChange}
        onAssetChange={vi.fn()}
        onLanyardChange={onLanyardChange}
        onClose={vi.fn()}
      />
    );

    // Officials tab (default)
    expect(screen.getByLabelText(/president name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/upload president signature/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/signatory 1 name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/signatory 2 name/i)).toBeInTheDocument();

    // About ID tab
    await user.click(screen.getByRole('tab', { name: /about id/i }));
    expect(screen.getByLabelText(/university name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/emergency banner text/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/footer notice title/i)).toBeInTheDocument();

    // Card & Lace tab
    await user.click(screen.getByRole('tab', { name: /card & lace/i }));
    expect(screen.getByLabelText(/corner roundness/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /jrmsu lace/i })).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: /solid color/i }));
    expect(onLanyardChange).toHaveBeenCalledWith('laceMode', 'solid');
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
