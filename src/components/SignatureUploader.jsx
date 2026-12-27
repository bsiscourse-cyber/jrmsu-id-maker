import { useEffect, useState } from 'react';
import { extractSignatureFromDataUrl } from '../utils/signatureExtractor.js';
import CameraCaptureModal from './CameraCaptureModal.jsx';
import './SignatureUploader.css';

const DEFAULT_ADJUST = { scale: 1.15, rotation: 0, offsetY: 0 };

const SignatureUploader = ({
  label = 'Signature',
  value,
  adjustment = DEFAULT_ADJUST,
  onChange,
  onAdjustmentChange,
  compact = false
}) => {
  const [rawSource, setRawSource] = useState(null);
  const [removeBg, setRemoveBg] = useState(true);
  const [autoStraighten, setAutoStraighten] = useState(true);
  const [sensitivity, setSensitivity] = useState(0.62);
  const [boldness, setBoldness] = useState(0.9);
  const [processing, setProcessing] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);

  const scale = adjustment?.scale ?? DEFAULT_ADJUST.scale;
  const rotation = adjustment?.rotation ?? DEFAULT_ADJUST.rotation;
  const offsetY = adjustment?.offsetY ?? DEFAULT_ADJUST.offsetY;

  useEffect(() => {
    if (!value) setRawSource(null);
  }, [value]);

  const processRaw = async (sourceDataUrl, opts) => {
    setProcessing(true);
    try {
      const output = await extractSignatureFromDataUrl(sourceDataUrl, opts);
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
        onAdjustmentChange?.({ ...DEFAULT_ADJUST });
        processRaw(reader.result, { removeBg, sensitivity, boldness, autoStraighten });
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleCameraCapture = rawDataUrl => {
    setCameraOpen(false);
    setRawSource(rawDataUrl);
    onAdjustmentChange?.({ ...DEFAULT_ADJUST });
    processRaw(rawDataUrl, { removeBg, sensitivity, boldness, autoStraighten });
  };

  const handleToggleRemoveBg = checked => {
    setRemoveBg(checked);
    if (rawSource) processRaw(rawSource, { removeBg: checked, sensitivity, boldness, autoStraighten });
  };

  const handleToggleAutoStraighten = checked => {
    setAutoStraighten(checked);
    if (rawSource && removeBg) {
      processRaw(rawSource, { removeBg: true, sensitivity, boldness, autoStraighten: checked });
    }
  };

  const handleSensitivityChange = nextVal => {
    setSensitivity(nextVal);
    if (rawSource && removeBg) {
      processRaw(rawSource, { removeBg: true, sensitivity: nextVal, boldness, autoStraighten });
    }
  };

  const handleBoldnessChange = nextVal => {
    setBoldness(nextVal);
    if (rawSource && removeBg) {
      processRaw(rawSource, { removeBg: true, sensitivity, boldness: nextVal, autoStraighten });
    }
  };

  const updateAdjust = patch => {
    onAdjustmentChange?.({ scale, rotation, offsetY, ...patch });
  };

  const handleRemove = () => {
    setRawSource(null);
    onAdjustmentChange?.({ ...DEFAULT_ADJUST });
    onChange?.(null);
  };

  const isAdjusted =
    Math.abs(scale - DEFAULT_ADJUST.scale) > 0.01 || rotation !== 0 || offsetY !== 0;

  return (
    <div className={`sig-uploader ${compact ? 'is-compact' : ''}`}>
      <div className="sig-uploader-box">
        {value ? (
          <img
            src={value}
            alt={`${label} preview`}
            className="sig-uploader-preview"
            style={{
              transform: `rotate(${rotation}deg) scale(${Math.min(1.35, Math.max(0.65, scale / 1.15))})`
            }}
          />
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

      <div className="sig-uploader-toggles">
        <label className="sig-bg-toggle">
          <input
            type="checkbox"
            checked={removeBg}
            onChange={e => handleToggleRemoveBg(e.target.checked)}
          />
          <span>Remove background</span>
        </label>

        {removeBg && (
          <label className="sig-bg-toggle">
            <input
              type="checkbox"
              checked={autoStraighten}
              onChange={e => handleToggleAutoStraighten(e.target.checked)}
            />
            <span>Auto-straighten</span>
          </label>
        )}
      </div>

      {value && (
        <div className="sig-adjust-panel">
          <div className="sig-slider-row">
            <span className="sig-slider-label">Size</span>
            <input
              type="range"
              min="0.5"
              max="2.2"
              step="0.05"
              aria-label={`${label} size`}
              value={scale}
              onChange={e => updateAdjust({ scale: Number(e.target.value) })}
            />
            <span className="sig-slider-val">{Math.round(scale * 100)}%</span>
          </div>

          <div className="sig-slider-row">
            <span className="sig-slider-label">Tilt</span>
            <input
              type="range"
              min="-25"
              max="25"
              step="1"
              aria-label={`${label} tilt`}
              value={rotation}
              onChange={e => updateAdjust({ rotation: Number(e.target.value) })}
            />
            <span className="sig-slider-val">{rotation > 0 ? `+${rotation}°` : `${rotation}°`}</span>
          </div>

          <div className="sig-slider-row">
            <span className="sig-slider-label">Position</span>
            <input
              type="range"
              min="-40"
              max="40"
              step="2"
              aria-label={`${label} vertical position`}
              value={offsetY}
              onChange={e => updateAdjust({ offsetY: Number(e.target.value) })}
            />
            <span className="sig-slider-val">{offsetY > 0 ? `+${offsetY}` : `${offsetY}`}</span>
          </div>

          {removeBg && rawSource && (
            <>
              <div className="sig-slider-row">
                <span className="sig-slider-label">Ink Bold</span>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.2"
                  aria-label={`${label} ink boldness`}
                  value={boldness}
                  onChange={e => handleBoldnessChange(Number(e.target.value))}
                />
                <span className="sig-slider-val">{boldness === 0 ? 'Thin' : boldness >= 1.4 ? 'Bold' : 'Med'}</span>
              </div>

              <div className="sig-slider-row">
                <span className="sig-slider-label">Clarity</span>
                <input
                  type="range"
                  min="0.2"
                  max="0.95"
                  step="0.05"
                  aria-label={`${label} ink clarity`}
                  value={sensitivity}
                  onChange={e => handleSensitivityChange(Number(e.target.value))}
                />
                <span className="sig-slider-val">{Math.round(sensitivity * 100)}%</span>
              </div>
            </>
          )}

          {isAdjusted && (
            <button
              type="button"
              className="sig-reset-adjust"
              onClick={() => onAdjustmentChange?.({ ...DEFAULT_ADJUST })}
            >
              Reset size &amp; tilt
            </button>
          )}
        </div>
      )}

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
