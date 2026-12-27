import { useState } from 'react';
import SignatureUploader from './SignatureUploader.jsx';
import './SettingsModal.css';

const FINISH_OPTIONS = [
  { id: 'glossy', label: 'Glossy' },
  { id: 'matte', label: 'Matte' },
  { id: 'holographic', label: 'Holographic' },
  { id: 'metallic', label: 'Metallic' }
];

const METAL_OPTIONS = [
  { id: 'silver', label: 'Silver' },
  { id: 'gold', label: 'Gold' },
  { id: 'graphite', label: 'Graphite' }
];

const LACE_MODES = [
  { id: 'school', label: 'JRMSU Lace' },
  { id: 'solid', label: 'Solid Color' },
  { id: 'custom', label: 'Custom Image' }
];

const STRAP_SWATCHES = ['#0b3b75', '#0a4a9e', '#111111', '#1f4e3d', '#9e262c', '#3d4551'];

const readFileAsDataUrl = (file, onLoad) => {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') onLoad(reader.result);
  };
  reader.readAsDataURL(file);
};

const SettingsModal = ({
  open,
  template,
  data,
  assets,
  lanyardStyle,
  onDataChange,
  onAssetChange,
  onSignatureAdjust,
  onLanyardChange,
  onClose
}) => {
  const [section, setSection] = useState('officials');

  if (!open) return null;

  const currentSealPreview = assets.seal || template.defaultSealUrl || '';

  const handleSealUpload = event => {
    const file = event.target.files?.[0];
    if (file) readFileAsDataUrl(file, url => onAssetChange('seal', url));
    event.target.value = '';
  };

  const handleStrapUpload = event => {
    const file = event.target.files?.[0];
    if (file) {
      readFileAsDataUrl(file, url => {
        onAssetChange('strapImage', url);
        onLanyardChange('laceMode', 'custom');
      });
    }
    event.target.value = '';
  };

  return (
    <div className="settings-backdrop" role="presentation" onClick={onClose}>
      <div
        className="settings-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="ID Settings"
        onClick={e => e.stopPropagation()}
      >
        <header className="settings-header">
          <div>
            <h2 className="settings-title">ID Settings</h2>
            <p className="settings-desc">Edit school details, officials, signatures, and ID lace</p>
          </div>
          <button type="button" className="settings-close" onClick={onClose} aria-label="Close settings">
            ✕
          </button>
        </header>

        <div className="settings-nav" role="tablist" aria-label="Settings sections">
          <button
            type="button"
            role="tab"
            aria-selected={section === 'officials'}
            className={`settings-nav-btn ${section === 'officials' ? 'is-active' : ''}`}
            onClick={() => setSection('officials')}
          >
            Officials
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === 'about'}
            className={`settings-nav-btn ${section === 'about' ? 'is-active' : ''}`}
            onClick={() => setSection('about')}
          >
            About ID
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === 'card'}
            className={`settings-nav-btn ${section === 'card' ? 'is-active' : ''}`}
            onClick={() => setSection('card')}
          >
            Card &amp; Lace
          </button>
        </div>

        <div className="settings-body">
          {section === 'officials' && (
            <div className="settings-stack">
              <div className="settings-card">
                <span className="settings-card-heading">Front — University President</span>
                <label className="field">
                  <span className="field-label">President Name</span>
                  <input
                    type="text"
                    value={data.presidentName}
                    onChange={e => onDataChange('presidentName', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">President Title</span>
                  <input
                    type="text"
                    value={data.presidentTitle}
                    onChange={e => onDataChange('presidentTitle', e.target.value)}
                  />
                </label>
                <div className="field">
                  <span className="field-label">President Signature</span>
                  <SignatureUploader
                    label="President Signature"
                    compact
                    value={assets.presidentSignature || null}
                    adjustment={data.signatureAdjustments?.presidentSignature}
                    onChange={url => onAssetChange('presidentSignature', url)}
                    onAdjustmentChange={adj => onSignatureAdjust?.('presidentSignature', adj)}
                  />
                </div>
              </div>

              <div className="settings-card">
                <span className="settings-card-heading">Back — Official Signatory 1</span>
                <label className="field">
                  <span className="field-label">Signatory 1 Name</span>
                  <input
                    type="text"
                    value={data.officialOneName}
                    onChange={e => onDataChange('officialOneName', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">Signatory 1 Title</span>
                  <input
                    type="text"
                    value={data.officialOneTitle}
                    onChange={e => onDataChange('officialOneTitle', e.target.value)}
                  />
                </label>
                <div className="field">
                  <span className="field-label">Signatory 1 Signature</span>
                  <SignatureUploader
                    label="Signatory 1 Signature"
                    compact
                    value={assets.officialOneSignature || null}
                    adjustment={data.signatureAdjustments?.officialOneSignature}
                    onChange={url => onAssetChange('officialOneSignature', url)}
                    onAdjustmentChange={adj => onSignatureAdjust?.('officialOneSignature', adj)}
                  />
                </div>
              </div>

              <div className="settings-card">
                <span className="settings-card-heading">Back — Official Signatory 2</span>
                <label className="field">
                  <span className="field-label">Signatory 2 Name</span>
                  <input
                    type="text"
                    value={data.officialTwoName}
                    onChange={e => onDataChange('officialTwoName', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">Signatory 2 Title</span>
                  <input
                    type="text"
                    value={data.officialTwoTitle}
                    onChange={e => onDataChange('officialTwoTitle', e.target.value)}
                  />
                </label>
                <div className="field">
                  <span className="field-label">Signatory 2 Signature</span>
                  <SignatureUploader
                    label="Signatory 2 Signature"
                    compact
                    value={assets.officialTwoSignature || null}
                    adjustment={data.signatureAdjustments?.officialTwoSignature}
                    onChange={url => onAssetChange('officialTwoSignature', url)}
                    onAdjustmentChange={adj => onSignatureAdjust?.('officialTwoSignature', adj)}
                  />
                </div>
              </div>
            </div>
          )}

          {section === 'about' && (
            <div className="settings-stack">
              <div className="settings-card">
                <span className="settings-card-heading">University Logo &amp; Header</span>
                <div className="seal-row">
                  <div className="seal-thumb">
                    {currentSealPreview && <img src={currentSealPreview} alt="University logo preview" />}
                  </div>
                  <div className="seal-actions">
                    <label className="subtle-btn">
                      Change logo
                      <input
                        type="file"
                        accept="image/*"
                        aria-label="Upload university logo"
                        className="sr-only"
                        onChange={handleSealUpload}
                      />
                    </label>
                    {assets.seal && (
                      <button
                        type="button"
                        className="text-btn text-btn-muted"
                        onClick={() => onAssetChange('seal', null)}
                      >
                        Use default JRMSU logo
                      </button>
                    )}
                  </div>
                </div>

                <label className="field">
                  <span className="field-label">Republic Header</span>
                  <input
                    type="text"
                    value={data.republic}
                    onChange={e => onDataChange('republic', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">University Name</span>
                  <input
                    type="text"
                    value={data.university}
                    onChange={e => onDataChange('university', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">Campus</span>
                  <input
                    type="text"
                    value={data.campus}
                    onChange={e => onDataChange('campus', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">University Motto</span>
                  <input
                    type="text"
                    value={data.motto}
                    onChange={e => onDataChange('motto', e.target.value)}
                  />
                </label>
              </div>

              <div className="settings-card">
                <span className="settings-card-heading">Back Card Labels &amp; Notice</span>
                <label className="field">
                  <span className="field-label">Emergency Banner Text</span>
                  <input
                    type="text"
                    value={data.emergencyHeader}
                    onChange={e => onDataChange('emergencyHeader', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">Signature Line Label</span>
                  <input
                    type="text"
                    value={data.studentSignatureLabel}
                    onChange={e => onDataChange('studentSignatureLabel', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">Footer Notice Title</span>
                  <input
                    type="text"
                    value={data.noticeTitle}
                    onChange={e => onDataChange('noticeTitle', e.target.value)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">Footer Notice Subtitle</span>
                  <input
                    type="text"
                    value={data.noticeSubtitle}
                    onChange={e => onDataChange('noticeSubtitle', e.target.value)}
                  />
                </label>

                <label className="sig-bg-toggle">
                  <input
                    type="checkbox"
                    checked={data.showQr !== false}
                    onChange={e => onDataChange('showQr', e.target.checked)}
                  />
                  <span>Show scannable QR code on back</span>
                </label>

                {data.showQr !== false && (
                  <label className="field">
                    <span className="field-label">QR Code Value (optional)</span>
                    <input
                      type="text"
                      value={data.qrValue || ''}
                      onChange={e => onDataChange('qrValue', e.target.value)}
                      placeholder={`Defaults to ID Number (${data.idNumber || 'TC-23-A-00921'})`}
                    />
                  </label>
                )}
              </div>
            </div>
          )}

          {section === 'card' && (
            <div className="settings-stack">
              <div className="settings-card">
                <span className="settings-card-heading">ID Card Material &amp; Shape</span>
                <div className="field">
                  <div className="range-label-row">
                    <span className="field-label">Corner Roundness</span>
                    <span className="range-val">{Math.round((lanyardStyle.cornerRadius ?? 0.12) * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.04"
                    max="0.32"
                    step="0.02"
                    aria-label="Corner roundness"
                    className="settings-range"
                    value={lanyardStyle.cornerRadius ?? 0.12}
                    onChange={e => onLanyardChange('cornerRadius', Number(e.target.value))}
                  />
                </div>

                <div className="field">
                  <span className="field-label">Card Finish</span>
                  <div className="pill-grid">
                    {FINISH_OPTIONS.map(option => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={lanyardStyle.finish === option.id}
                        className={`pill-btn ${lanyardStyle.finish === option.id ? 'is-active' : ''}`}
                        onClick={() => onLanyardChange('finish', option.id)}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field">
                  <span className="field-label">Clamp Hardware</span>
                  <div className="pill-row">
                    {METAL_OPTIONS.map(option => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={lanyardStyle.metal === option.id}
                        className={`pill-btn ${lanyardStyle.metal === option.id ? 'is-active' : ''}`}
                        onClick={() => onLanyardChange('metal', option.id)}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="settings-card">
                <span className="settings-card-heading">ID Lace Design</span>
                <div className="field">
                  <span className="field-label">Lace Style</span>
                  <div className="pill-row">
                    {LACE_MODES.map(mode => (
                      <button
                        key={mode.id}
                        type="button"
                        aria-pressed={(lanyardStyle.laceMode || 'school') === mode.id}
                        className={`pill-btn ${(lanyardStyle.laceMode || 'school') === mode.id ? 'is-active' : ''}`}
                        onClick={() => onLanyardChange('laceMode', mode.id)}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field">
                  <span className="field-label">Lace Base Color</span>
                  <div className="swatch-row">
                    {STRAP_SWATCHES.map(hex => (
                      <button
                        key={hex}
                        type="button"
                        aria-label={`Lace color ${hex}`}
                        aria-pressed={lanyardStyle.strapColor === hex}
                        className={`swatch ${lanyardStyle.strapColor === hex ? 'is-active' : ''}`}
                        style={{ backgroundColor: hex }}
                        onClick={() => onLanyardChange('strapColor', hex)}
                      />
                    ))}
                    <label className="swatch-picker" title="Custom lace color">
                      <input
                        type="color"
                        aria-label="Custom lace color"
                        value={lanyardStyle.strapColor}
                        onChange={e => onLanyardChange('strapColor', e.target.value)}
                      />
                    </label>
                  </div>
                </div>

                {lanyardStyle.laceMode === 'custom' && (
                  <div className="file-row">
                    <span className="file-row-label">Custom Lace Image</span>
                    <div className="file-row-actions">
                      <label className="text-btn">
                        {assets.strapImage ? 'Replace' : 'Upload'}
                        <input
                          type="file"
                          accept="image/*"
                          aria-label="Upload custom lace image"
                          className="sr-only"
                          onChange={handleStrapUpload}
                        />
                      </label>
                      {assets.strapImage && (
                        <button
                          type="button"
                          className="text-btn text-btn-muted"
                          onClick={() => onAssetChange('strapImage', null)}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
