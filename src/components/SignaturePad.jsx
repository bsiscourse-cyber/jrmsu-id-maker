import { useRef, useState } from 'react';
import './SignaturePad.css';

const PAD_WIDTH = 520;
const PAD_HEIGHT = 150;

const SignaturePad = ({ value, onChange }) => {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const [mode, setMode] = useState('draw');

  const getPoint = event => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / Math.max(rect.width, 1);
    const scaleY = canvas.height / Math.max(rect.height, 1);
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY
    };
  };

  const handlePointerDown = event => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    setMode('draw');
    drawingRef.current = true;
    canvas.setPointerCapture?.(event.pointerId);
    const pt = getPoint(event);
    ctx.strokeStyle = '#181818';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  };

  const handlePointerMove = event => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    const pt = getPoint(event);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const handlePointerUp = event => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const canvas = canvasRef.current;
    canvas?.releasePointerCapture?.(event.pointerId);
    if (canvas) {
      onChange?.(canvas.toDataURL('image/png'));
    }
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setMode('draw');
    onChange?.(null);
  };

  const handleUpload = event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setMode('image');
        onChange?.(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <div className="sig-pad">
      <div className="sig-pad-surface">
        {mode === 'image' && value ? (
          <img src={value} alt="Uploaded student signature" className="sig-pad-preview" />
        ) : (
          <canvas
            ref={canvasRef}
            width={PAD_WIDTH}
            height={PAD_HEIGHT}
            aria-label="Draw student signature"
            className="sig-pad-canvas"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          />
        )}
        <div className="sig-pad-baseline" aria-hidden="true" />
        {!value && <span className="sig-pad-hint">Sign here</span>}
      </div>

      <div className="sig-pad-actions">
        <label className="sig-pad-link">
          Upload image
          <input
            type="file"
            accept="image/*"
            aria-label="Upload signature image"
            className="sr-only"
            onChange={handleUpload}
          />
        </label>
        <button type="button" className="sig-pad-clear" onClick={handleClear}>
          Clear
        </button>
      </div>
    </div>
  );
};

export default SignaturePad;
