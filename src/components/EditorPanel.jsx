import { Download, RotateCcw, SlidersHorizontal, Upload } from 'lucide-react';
import SignatureUploader from './SignatureUploader.jsx';
import './EditorPanel.css';

const readFileAsDataUrl = (file, onLoad) => {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') onLoad(reader.result);
  };
  reader.readAsDataURL(file);
};

const DEFAULT_FIELD_LABELS = {
  photo: 'Student Photo',
  photoUploadAria: 'Upload student photo',
  idNumber: 'ID Number',
  fullName: 'Full Name',
  course: 'Course / Program',
  signature: 'Student Signature'
};

const DEFAULT_PLACEHOLDERS = {
  idNumber: 'TC-23-A-00921',
  fullName: 'ROLDAN J. TURTOR',
  course: 'BSIS'
};

const EditorPanel = ({
  template,
  templateName = 'JRMSU Classic',
  templates = [],
  activeTemplateId,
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
  onDownload
}) => {
  const labels = { ...DEFAULT_FIELD_LABELS, ...(template?.fieldLabels || {}) };
  const placeholders = { ...DEFAULT_PLACEHOLDERS, ...(template?.placeholders || {}) };
  const displayCategory = template?.categoryLabel || templateName;

  const handlePhotoChange = event => {
    const file = event.target.files?.[0];
    if (file) readFileAsDataUrl(file, url => onAssetChange('photo', url));
    event.target.value = '';
  };

  return (
    <aside className="editor-panel" aria-label="ID card editor">
      <header className="editor-header">
        <div className="editor-brand">
          <span className="editor-kicker">JRMSU Studio</span>
          <div className="editor-title-row">
            <h1 className="editor-title">ID Maker</h1>
            <span className="editor-subtitle">{displayCategory}</span>
          </div>
        </div>
        <div className="editor-header-actions">
          <button type="button" className="header-action-btn" onClick={onOpenSettings}>
            <SlidersHorizontal size={13} strokeWidth={2} aria-hidden="true" />
            <span>Settings</span>
          </button>
          <button type="button" className="reset-btn" onClick={onReset} title="Reset current ID">
            <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </header>

      {templates.length > 1 && (
        <div className="editor-role-bar">
          <div className="editor-role-header">
            <span className="editor-section-kicker">ID Type</span>
            <span className="editor-role-count">({templates.length})</span>
          </div>
          <div className="editor-role-pills" role="group" aria-label="ID type filter">
            {templates.map(tpl => {
              const isSelected = tpl.id === activeTemplateId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  aria-pressed={isSelected}
                  className={`role-filter-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() => onTemplateChange?.(tpl.id)}
                >
                  {tpl.roleLabel || tpl.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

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
                  <img src={assets.photo} alt="Portrait preview" />
                ) : (
                  <span className="photo-placeholder-dot" aria-hidden="true">
                    2×2
                  </span>
                )}
              </div>
              <div className="photo-meta">
                <span className="field-label">{labels.photo}</span>
                <div className="photo-actions">
                  <label className="subtle-btn">
                    <Upload size={12} strokeWidth={2} aria-hidden="true" />
                    <span>{assets.photo ? 'Change photo' : 'Upload photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      aria-label={labels.photoUploadAria}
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
              <span className="field-label">{labels.idNumber}</span>
              <input
                type="text"
                value={data.idNumber}
                onChange={e => onDataChange('idNumber', e.target.value)}
                placeholder={placeholders.idNumber}
              />
            </label>

            <label className="field">
              <span className="field-label">{labels.fullName}</span>
              <input
                type="text"
                value={data.fullName}
                onChange={e => onDataChange('fullName', e.target.value)}
                placeholder={placeholders.fullName}
              />
            </label>

            <label className="field">
              <span className="field-label">{labels.course}</span>
              <input
                type="text"
                value={data.course}
                onChange={e => onDataChange('course', e.target.value)}
                placeholder={placeholders.course}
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
              <span className="field-label">{labels.signature}</span>
              <SignatureUploader
                label={labels.signature}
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
        <button type="button" className="export-btn export-btn-primary" onClick={() => onDownload('front')}>
          <Download size={13} strokeWidth={2.2} aria-hidden="true" />
          <span>Download Front</span>
        </button>
        <button type="button" className="export-btn" onClick={() => onDownload('back')}>
          <Download size={13} strokeWidth={2} aria-hidden="true" />
          <span>Download Back</span>
        </button>
      </footer>
    </aside>
  );
};

export default EditorPanel;
