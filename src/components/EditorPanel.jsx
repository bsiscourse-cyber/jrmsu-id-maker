import { Download, FileArchive, RotateCcw, SlidersHorizontal, Upload } from 'lucide-react';
import SignatureUploader from './SignatureUploader.jsx';
import { TEMPLATES } from '../templates/index.js';
import './EditorPanel.css';

const readFileAsDataUrl = (file, onLoad) => {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') onLoad(reader.result);
  };
  reader.readAsDataURL(file);
};

const EditorPanel = ({
  templateId,
  templateName = 'JRMSU Executive',
  templates = TEMPLATES,
  side,
  data,
  assets,
  onTemplateChange,
  onSideChange,
  onDataChange,
  onAssetChange,
  onSignatureAdjust,
  onOpenSettings,
  onReset,
  onDownload,
  onDownloadZip
}) => {
  const activeTemplate =
    templates.find(item => item.id === templateId) ||
    templates.find(item => item.name === templateName) ||
    templates[0];
  const swatchColors = activeTemplate?.swatch || ['#0a1d47', '#d4af37'];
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
          <span className="editor-subtitle">{templateName}</span>
        </div>
        <div className="editor-header-actions">
          <button type="button" className="header-action-btn" onClick={onOpenSettings}>
            <SlidersHorizontal size={12} strokeWidth={2} aria-hidden="true" />
            <span>Settings</span>
          </button>
          <button type="button" className="reset-btn" onClick={onReset}>
            <RotateCcw size={12} strokeWidth={2} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </header>

      <div className="style-switcher">
        <div className="style-switcher-head">
          <label htmlFor="id-style-select" className="field-label">
            ID Style
          </label>
          {activeTemplate?.badge && <span className="style-badge">{activeTemplate.badge}</span>}
        </div>
        <div className="style-select-wrap">
          <span
            className="style-swatch"
            aria-hidden="true"
            style={{
              background: `linear-gradient(135deg, ${swatchColors[0]} 50%, ${swatchColors[1]} 50%)`
            }}
          />
          <select
            id="id-style-select"
            className="style-select"
            aria-label="ID Style"
            value={activeTemplate?.id || ''}
            onChange={e => onTemplateChange?.(e.target.value)}
          >
            {templates.map(item => (
              <option key={item.id} value={item.id}>
                {item.optionLabel || item.name}
              </option>
            ))}
          </select>
        </div>
      </div>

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
                    <Upload size={12} strokeWidth={2} aria-hidden="true" />
                    <span>{assets.photo ? 'Change photo' : 'Upload photo'}</span>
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
                placeholder="TC-23-A-00921"
              />
            </label>

            <label className="field">
              <span className="field-label">Full Name</span>
              <input
                type="text"
                value={data.fullName}
                onChange={e => onDataChange('fullName', e.target.value)}
                placeholder="ROLDAN J. TURTOR"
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
              <SignatureUploader
                label="Student Signature"
                value={assets.studentSignature || null}
                adjustment={data.signatureAdjustments?.studentSignature}
                onChange={url => onAssetChange('studentSignature', url)}
                onAdjustmentChange={adj => onSignatureAdjust?.('studentSignature', adj)}
              />
            </div>
          </section>
        )}
      </div>

      <footer className="editor-footer">
        <button type="button" className="export-btn" onClick={() => onDownload('front')}>
          <Download size={13} strokeWidth={2} aria-hidden="true" />
          <span>Download Front</span>
        </button>
        <button type="button" className="export-btn" onClick={() => onDownload('back')}>
          <Download size={13} strokeWidth={2} aria-hidden="true" />
          <span>Download Back</span>
        </button>
        <button
          type="button"
          className="export-btn export-btn-primary export-btn-full"
          onClick={onDownloadZip}
        >
          <FileArchive size={13} strokeWidth={2.2} aria-hidden="true" />
          <span>Download ZIP</span>
        </button>
      </footer>
    </aside>
  );
};

export default EditorPanel;
