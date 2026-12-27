import { useEffect, useRef, useState } from 'react';
import './CameraCaptureModal.css';

const CameraCaptureModal = ({ title = 'Capture signature', onCapture, onClose }) => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    const startCamera = async () => {
      if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
        setError('Camera is not available on this device or browser. You can upload a photo instead.');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: 'environment' },
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: false
        });
        if (!active) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        setReady(true);
      } catch {
        if (active) {
          setError('Could not access camera. Please allow camera permission or upload a photo instead.');
        }
      }
    };

    startCamera();

    return () => {
      active = false;
      streamRef.current?.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    };
  }, []);

  const handleCapture = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    // Crop cleanly to the centered signature guide box (80% width × 44% height)
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const cropW = Math.round(vw * 0.8);
    const cropH = Math.round(vh * 0.44);
    const cropX = Math.round((vw - cropW) / 2);
    const cropY = Math.round((vh - cropH) / 2);

    const canvas = document.createElement('canvas');
    canvas.width = cropW;
    canvas.height = cropH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
    const rawDataUrl = canvas.toDataURL('image/png');
    onCapture?.(rawDataUrl);
  };

  return (
    <div className="cam-backdrop" role="presentation" onClick={onClose}>
      <div
        className="cam-modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={e => e.stopPropagation()}
      >
        <header className="cam-header">
          <span className="cam-title">{title}</span>
          <button type="button" className="cam-close" onClick={onClose} aria-label="Close camera">
            ✕
          </button>
        </header>

        <div className="cam-viewport">
          {error ? (
            <p className="cam-error">{error}</p>
          ) : (
            <>
              <video ref={videoRef} playsInline muted className="cam-video" />
              <div className="cam-guide" aria-hidden="true">
                <span>Center signature on white paper</span>
              </div>
            </>
          )}
        </div>

        <footer className="cam-footer">
          <button type="button" className="cam-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="cam-btn cam-btn-primary" disabled={!ready} onClick={handleCapture}>
            Capture &amp; Extract
          </button>
        </footer>
      </div>
    </div>
  );
};

export default CameraCaptureModal;
