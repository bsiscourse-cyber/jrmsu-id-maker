import { useEffect, useState } from 'react';
import { extractSignatureFromDataUrl } from '../utils/signatureExtractor.js';
import CameraCaptureModal from './CameraCaptureModal.jsx';
import './SignatureUploader.css';

const SignatureUploader = ({ label = 'Signature', value, onChange, compact = false }) => {
  const [rawSource, setRawSource] = useState(null);
  const [removeBg, setRemoveBg] = useState(true);
  const [sensitivity, setSensitivity] = useState(0.55);
  const [processing, setProcessing] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);

  // Clear local rawSource if value was cleared externally (e.g. Reset)
  useEffect(() => {
    if (!value) setRawSource(null);
  }, [value]);

  const processRaw = async (sourceDataUrl, nextRemoveBg, nextSensitivity) => {
    setProcessing(true);
    try {
      const output = await extractSignatureFromDataUrl(sourceDataUrl, {
        removeBg: nextRemoveBg,
        sensitivity: nextSensitivity
      });
      onChange?.(output);
    } finally {
      setProcessing(false);
    }
  };

  const handleFile = event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawSource(reader.result);
        processRaw(reader.result, removeBg, sensitivity);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleCameraCapture = rawDataUrl => {
    setCameraOpen(false);
    setRawSource(rawDataUrl);
    processRaw(rawDataUrl, removeBg, sensitivity);
  };

  const handleToggleRemoveBg = checked => {
    setRemoveBg(checked);
    if (rawSource) processRaw(rawSource, checked, sensitivity);
  };

  const handleSensitivityChange = nextVal => {
    setSensitivity(nextVal);
    if (rawSource && removeBg) processRaw(rawSource, true, nextVal);
  };

  const handleRemove = () => {
    setRawSource(null);
    onChange?.(null);
  };

  return (
    <div className={`sig-uploader ${compact ? 'is-compact' : ''}`}>
      <div className="sig-uploader-box">
        {value ? (
          <img src={value} alt={`${label} preview`} className="sig-uploader-preview" />
        ) : (
          <span className="sig-uploader-empty">
            {processing ? 'Extracting signature…' : 'Upload photo or scan via camera'}
          </span>
        )}
      </div>

      <div className="sig-uploader-toolbar">
        <div className="sig-uploader-btns">
          <label className="sig-action-btn">
            {value ? 'Replace photo' : 'Upload photo'}
            <input
              type="file"
              accept="image/*"
              aria-label={`Upload ${label}`}
              className="sr-only"
              onChange={handleFile}
            />
          </label>
          <button type="button" className="sig-action-btn" onClick={() => setCameraOpen(true)}>
            Camera
          </button>
        </div>

        {value && (
          <button type="button" className="sig-remove-btn" onClick={handleRemove}>
            Remove
          </button>
        )}
      </div>

      <div className="sig-uploader-controls">
        <label className="sig-bg-toggle">
          <input
            type="checkbox"
            checked={removeBg}
            onChange={e => handleToggleRemoveBg(e.target.checked)}
          />
          <span>Remove background</span>
        </label>

        {removeBg && rawSource && (
          <label className="sig-threshold">
            <span>Clean</span>
            <input
              type="range"
              min="0.15"
              max="0.9"
              step="0.05"
              aria-label={`${label} ink sensitivity`}
              value={sensitivity}
              onChange={e => handleSensitivityChange(Number(e.target.value))}
            />
          </label>
        )}
      </div>

      {cameraOpen && (
        <CameraCaptureModal
          title={`Capture signature — ${label}`}
          onCapture={handleCameraCapture}
          onClose={() => setCameraOpen(false)}
        />
      )}
    </div>
  );
};

export default SignatureUploader;
