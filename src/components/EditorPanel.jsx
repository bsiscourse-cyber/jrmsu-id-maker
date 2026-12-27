import { useState } from 'react';
import SignaturePad from './SignaturePad.jsx';
import './EditorPanel.css';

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

const STRAP_SWATCHES = ['#0b3b75', '#111111', '#1f4e3d', '#9e262c', '#3d4551', '#d8d4cb'];

const readFileAsDataUrl = (file, onLoad) => {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') onLoad(reader.result);
  };
  reader.readAsDataURL(file);
};

const FileRow = ({ label, value, onChange, accept = 'image/*' }) => {
  const handleFile = event => {
    const file = event.target.files?.[0];
    if (file) readFileAsDataUrl(file, onChange);
    event.target.value = '';
  };

  return (
    <div className="file-row">
      <span className="file-row-label">{label}</span>
      <div className="file-row-actions">
        <label className="text-btn">
          {value ? 'Replace' : 'Upload'}
          <input type="file" accept={accept} className="sr-only" onChange={handleFile} />
        </label>
        {value && (
          <button type="button" className="text-btn text-btn-muted" onClick={() => onChange(null)}>
            Remove
          </button>
        )}
      </div>
    </div>
  );
};

const EditorPanel = ({
  side,
  data,
  assets,
  lanyardStyle,
  onSideChange,
  onDataChange,
  onAssetChange,
  onLanyardChange,
  onReset,
  onDownload
}) => {
  const [schoolOpen, setSchoolOpen] = useState(false);
  const [lanyardOpen, setLanyardOpen] = useState(false);

  const handlePhotoChange = event => {
    const file = event.target.files?.[0];
    if (file) readFileAsDataUrl(file, url => onAssetChange('photo', url));
    event.target.value = '';
  };

  return (
    <aside className="editor-panel" aria-label="ID card editor">
      <header className="editor-header">
        <div className="editor-brand">
          <span className="editor-title">ID Maker</span>
          <span className="editor-subtitle">JRMSU Classic</span>
        </div>
        <button type="button" className="reset-btn" onClick={onReset}>
          Reset
        </button>
      </header>

      <div className="editor-tabs" role="tablist" aria-label="ID card side">
        <button
          type="button"
          role="tab"
          aria-selected={side === 'front'}
          className={`editor-tab ${side === 'front' ? 'is-active' : ''}`}
          onClick={() => onSideChange('front')}
        >
          Front
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={side === 'back'}
          className={`editor-tab ${side === 'back' ? 'is-active' : ''}`}
          onClick={() => onSideChange('back')}
        >
          Back
        </button>
      </div>

      <div className="editor-scroll">
        {side === 'front' ? (
          <section className="editor-section" aria-label="Front ID details">
            <div className="photo-uploader">
              <div className="photo-thumb">
                {assets.photo ? (
                  <img src={assets.photo} alt="Student portrait preview" />
                ) : (
                  <span className="photo-placeholder-dot" aria-hidden="true">
                    2×2
                  </span>
                )}
              </div>
              <div className="photo-meta">
                <span className="field-label">Student Photo</span>
                <div className="photo-actions">
                  <label className="subtle-btn">
                    {assets.photo ? 'Change photo' : 'Upload photo'}
                    <input
                      type="file"
                      accept="image/*"
                      aria-label="Upload student photo"
                      className="sr-only"
                      onChange={handlePhotoChange}
                    />
                  </label>
                  {assets.photo && (
                    <button
                      type="button"
                      className="text-btn text-btn-muted"
                      onClick={() => onAssetChange('photo', null)}
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>

            <label className="field">
              <span className="field-label">ID Number</span>
              <input
                type="text"
                value={data.idNumber}
                onChange={e => onDataChange('idNumber', e.target.value)}
                placeholder="TC-26-A-00124"
              />
            </label>

            <label className="field">
              <span className="field-label">Full Name</span>
              <input
                type="text"
                value={data.fullName}
                onChange={e => onDataChange('fullName', e.target.value)}
                placeholder="JUAN DELA CRUZ"
              />
            </label>

            <label className="field">
              <span className="field-label">Course / Program</span>
              <input
                type="text"
                value={data.course}
                onChange={e => onDataChange('course', e.target.value)}
                placeholder="BSIS"
              />
            </label>
          </section>
        ) : (
          <section className="editor-section" aria-label="Back ID details">
            <label className="field">
              <span className="field-label">Contact Person</span>
              <input
                type="text"
                value={data.emergencyName}
                onChange={e => onDataChange('emergencyName', e.target.value)}
                placeholder="Emergency contact name"
              />
            </label>

            <label className="field">
              <span className="field-label">Address</span>
              <textarea
                rows={2}
                value={data.emergencyAddress}
                onChange={e => onDataChange('emergencyAddress', e.target.value)}
                placeholder="Barangay, Municipality, Province"
              />
            </label>

            <label className="field">
              <span className="field-label">Phone Number</span>
              <input
                type="tel"
                value={data.emergencyPhone}
                onChange={e => onDataChange('emergencyPhone', e.target.value)}
                placeholder="09171234567"
              />
            </label>

            <div className="field">
              <span className="field-label">Student Signature</span>
              <SignaturePad
                value={assets.studentSignature || null}
                onChange={url => onAssetChange('studentSignature', url)}
              />
            </div>
          </section>
        )}

        <div className="accordion-group">
          <div className="accordion-item">
            <button
              type="button"
              className="accordion-trigger"
              aria-expanded={schoolOpen}
              onClick={() => setSchoolOpen(open => !open)}
            >
              <span>School &amp; Officials</span>
              <span className={`chevron ${schoolOpen ? 'is-open' : ''}`} aria-hidden="true">
                ▾
              </span>
            </button>

            {schoolOpen && (
              <div className="accordion-body">
                <FileRow
                  label="School Seal"
                  value={assets.seal}
                  onChange={url => onAssetChange('seal', url)}
                />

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
                  <span className="field-label">Motto</span>
                  <input
                    type="text"
                    value={data.motto}
                    onChange={e => onDataChange('motto', e.target.value)}
                  />
                </label>

                <div className="divider-line" />

                <label className="field">
                  <span className="field-label">University President</span>
                  <input
                    type="text"
                    value={data.presidentName}
                    onChange={e => onDataChange('presidentName', e.target.value)}
                  />
                </label>
                <FileRow
                  label="President Signature"
                  value={assets.presidentSignature}
                  onChange={url => onAssetChange('presidentSignature', url)}
                />

                <div className="divider-line" />

                <label className="field">
                  <span className="field-label">Signatory 1 (Back)</span>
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
                <FileRow
                  label="Signatory 1 Signature"
                  value={assets.officialOneSignature}
                  onChange={url => onAssetChange('officialOneSignature', url)}
                />

                <div className="divider-line" />

                <label className="field">
                  <span className="field-label">Signatory 2 (Back)</span>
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
                <FileRow
                  label="Signatory 2 Signature"
                  value={assets.officialTwoSignature}
                  onChange={url => onAssetChange('officialTwoSignature', url)}
                />
              </div>
            )}
          </div>

          <div className="accordion-item">
            <button
              type="button"
              className="accordion-trigger"
              aria-expanded={lanyardOpen}
              onClick={() => setLanyardOpen(open => !open)}
            >
              <span>Card &amp; Lanyard</span>
              <span className={`chevron ${lanyardOpen ? 'is-open' : ''}`} aria-hidden="true">
                ▾
              </span>
            </button>

            {lanyardOpen && (
              <div className="accordion-body">
                <div className="field">
                  <span className="field-label">Card Finish</span>
                  <div className="pill-grid">
                    {FINISH_OPTIONS.map(option => (
                      <button
                        key={option.id}
                        type="button"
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
                        className={`pill-btn ${lanyardStyle.metal === option.id ? 'is-active' : ''}`}
                        onClick={() => onLanyardChange('metal', option.id)}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field">
                  <span className="field-label">Strap Color</span>
                  <div className="swatch-row">
                    {STRAP_SWATCHES.map(hex => (
                      <button
                        key={hex}
                        type="button"
                        aria-label={`Strap color ${hex}`}
                        className={`swatch ${lanyardStyle.strapColor === hex ? 'is-active' : ''}`}
                        style={{ backgroundColor: hex }}
                        onClick={() => onLanyardChange('strapColor', hex)}
                      />
                    ))}
                    <label className="swatch-picker" title="Custom strap color">
                      <input
                        type="color"
                        aria-label="Custom strap color"
                        value={lanyardStyle.strapColor}
                        onChange={e => onLanyardChange('strapColor', e.target.value)}
                      />
                    </label>
                  </div>
                </div>

                <FileRow
                  label="Strap Print Image"
                  value={assets.strapImage}
                  onChange={url => onAssetChange('strapImage', url)}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="editor-footer">
        <button type="button" className="export-btn export-btn-primary" onClick={() => onDownload('front')}>
          Download Front
        </button>
        <button type="button" className="export-btn" onClick={() => onDownload('back')}>
          Download Back
        </button>
      </footer>
    </aside>
  );
};

export default EditorPanel;
