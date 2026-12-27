import QRCode from 'qrcode';

export const drawRoundedRect = (ctx, x, y, w, h, r) => {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
};

export const fitTextSize = (ctx, text, maxWidth, startSize, minSize, fontBuilder) => {
  const safeText = String(text ?? '').trim();
  if (!safeText) return startSize;
  let size = startSize;
  while (size > minSize) {
    ctx.font = fontBuilder(size);
    if (ctx.measureText(safeText).width <= maxWidth) return size;
    size -= 1;
  }
  return minSize;
};

export const wrapLines = (ctx, text, maxWidth, maxLines = 2) => {
  const cleaned = String(text ?? '')
    .trim()
    .replace(/\s+/g, ' ');
  if (!cleaned) return [];
  const words = cleaned.split(' ');
  const lines = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        let rest = words.slice(i).join(' ');
        if (ctx.measureText(rest).width > maxWidth) {
          while (rest.length > 1 && ctx.measureText(`${rest}…`).width > maxWidth) {
            rest = rest.slice(0, -1).trimEnd();
          }
          rest = `${rest}…`;
        }
        lines.push(rest);
        return lines;
      }
    }
  }

  if (current) lines.push(current);
  return lines.slice(0, maxLines);
};

export const drawCoverImage = (ctx, image, x, y, w, h, verticalBias = 0.28) => {
  if (!image || !image.width || !image.height) return;
  const scale = Math.max(w / image.width, h / image.height);
  const drawW = image.width * scale;
  const drawH = image.height * scale;
  const drawX = x + (w - drawW) / 2;
  const drawY = y + (h - drawH) * verticalBias;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.drawImage(image, drawX, drawY, drawW, drawH);
  ctx.restore();
};

export const drawContainedImage = (ctx, image, cx, cy, maxW, maxH) => {
  if (!image || !image.width || !image.height) return;
  const scale = Math.min(maxW / image.width, maxH / image.height);
  const w = image.width * scale;
  const h = image.height * scale;
  ctx.drawImage(image, cx - w / 2, cy - h / 2, w, h);
};

export const drawTransformedSignature = (ctx, image, cx, cy, baseW, baseH, adjust = {}) => {
  if (!image || !image.width || !image.height) return;
  const userScale = Math.min(2.4, Math.max(0.4, adjust?.scale ?? 1.15));
  const rotationDeg = Math.min(35, Math.max(-35, adjust?.rotation ?? 0));
  const offsetY = Math.min(60, Math.max(-60, adjust?.offsetY ?? 0));

  const maxW = baseW * userScale;
  const maxH = baseH * userScale;
  const fit = Math.min(maxW / image.width, maxH / image.height);
  const w = image.width * fit;
  const h = image.height * fit;

  ctx.save();
  ctx.translate(cx, cy + offsetY);
  if (rotationDeg !== 0) {
    ctx.rotate((rotationDeg * Math.PI) / 180);
  }
  ctx.drawImage(image, -w / 2, -h / 2, w, h);
  ctx.restore();
};

export const drawPhotoPlaceholder = (ctx, x, y, w, h) => {
  ctx.save();
  const bg = ctx.createLinearGradient(x, y, x, y + h);
  bg.addColorStop(0, '#eef2f7');
  bg.addColorStop(1, '#dce4ee');
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);

  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const cx = x + w / 2;
  ctx.fillStyle = '#b9c6d6';
  ctx.beginPath();
  ctx.arc(cx, y + h * 0.37, w * 0.19, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx, y + h * 0.94, w * 0.36, h * 0.31, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

export const drawDefaultSeal = (ctx, cx, cy, radius, options = {}) => {
  const { watermark = false, alpha = 1 } = options;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);

  const outerGold = watermark ? '#0a3e7d' : '#e6bc32';
  const ringFill = watermark ? '#104e98' : '#f2cf4e';
  const innerGreen = watermark ? '#0b4487' : '#256b3a';
  const innerBlue = watermark ? '#093970' : '#0f56a8';
  const cream = watermark ? '#ffffff' : '#faf7ea';

  // Outer metallic rim
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = outerGold;
  ctx.fill();

  // Gold text ring
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.93, 0, Math.PI * 2);
  ctx.fillStyle = ringFill;
  ctx.fill();

  ctx.strokeStyle = watermark ? 'rgba(255,255,255,0.4)' : '#8d6c12';
  ctx.lineWidth = Math.max(1.5, radius * 0.025);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.92, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle decorative dots around ring
  if (!watermark) {
    ctx.fillStyle = '#5c4508';
    const dots = 24;
    for (let i = 0; i < dots; i++) {
      const a = (i / dots) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * radius * 0.81, Math.sin(a) * radius * 0.81, Math.max(1, radius * 0.02), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Inner circle medallion
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.69, 0, Math.PI * 2);
  ctx.fillStyle = innerGreen;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.61, 0, Math.PI * 2);
  ctx.fillStyle = innerBlue;
  ctx.fill();

  // Inner shield crest
  ctx.beginPath();
  ctx.moveTo(-radius * 0.34, -radius * 0.36);
  ctx.lineTo(radius * 0.34, -radius * 0.36);
  ctx.lineTo(radius * 0.34, radius * 0.08);
  ctx.quadraticCurveTo(radius * 0.34, radius * 0.4, 0, radius * 0.5);
  ctx.quadraticCurveTo(-radius * 0.34, radius * 0.4, -radius * 0.34, radius * 0.08);
  ctx.closePath();
  ctx.fillStyle = watermark ? 'rgba(255,255,255,0.35)' : '#1a4229';
  ctx.fill();

  // Stylized bust silhouette inside crest
  ctx.fillStyle = cream;
  ctx.beginPath();
  ctx.arc(0, -radius * 0.12, radius * 0.145, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(0, radius * 0.2, radius * 0.23, radius * 0.17, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  // Small open book accent at bottom of crest
  ctx.fillStyle = watermark ? 'rgba(255,255,255,0.75)' : '#f8d85a';
  ctx.fillRect(-radius * 0.16, radius * 0.24, radius * 0.32, radius * 0.11);

  ctx.restore();
};

export const drawDefaultSignature = (ctx, cx, cy, width, height, variant = 0) => {
  ctx.save();
  ctx.translate(cx - width / 2, cy - height / 2);
  ctx.strokeStyle = 'rgba(24, 24, 24, 0.86)';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();

  if (variant === 0) {
    // Sweeping executive president signature
    ctx.moveTo(width * 0.06, height * 0.64);
    ctx.bezierCurveTo(width * 0.18, height * 0.22, width * 0.3, height * 0.84, width * 0.34, height * 0.46);
    ctx.bezierCurveTo(width * 0.38, height * 0.14, width * 0.46, height * 0.82, width * 0.52, height * 0.44);
    ctx.bezierCurveTo(width * 0.58, height * 0.12, width * 0.62, height * 0.92, width * 0.68, height * 0.52);
    ctx.bezierCurveTo(width * 0.74, height * 0.3, width * 0.82, height * 0.68, width * 0.94, height * 0.46);
    ctx.moveTo(width * 0.14, height * 0.52);
    ctx.quadraticCurveTo(width * 0.52, height * 0.36, width * 0.92, height * 0.34);
  } else if (variant === 1) {
    // Tall looped signature (Asso. Dean)
    ctx.moveTo(width * 0.18, height * 0.76);
    ctx.bezierCurveTo(width * 0.16, height * 0.12, width * 0.34, height * 0.12, width * 0.28, height * 0.78);
    ctx.bezierCurveTo(width * 0.36, height * 0.42, width * 0.46, height * 0.78, width * 0.52, height * 0.44);
    ctx.bezierCurveTo(width * 0.58, height * 0.2, width * 0.68, height * 0.76, width * 0.82, height * 0.48);
  } else {
    // Compact twin-loop signature (Campus Director)
    ctx.moveTo(width * 0.22, height * 0.74);
    ctx.bezierCurveTo(width * 0.26, height * 0.18, width * 0.44, height * 0.82, width * 0.48, height * 0.34);
    ctx.bezierCurveTo(width * 0.52, height * 0.08, width * 0.58, height * 0.82, width * 0.66, height * 0.48);
    ctx.bezierCurveTo(width * 0.72, height * 0.26, width * 0.78, height * 0.64, width * 0.84, height * 0.42);
  }

  ctx.stroke();
  ctx.restore();
};

export const drawScannableQrCode = (ctx, text, x, y, size, drawCenterSeal, options = {}) => {
  const payload = String(text ?? '').trim();
  if (!payload) return false;

  let qr;
  try {
    qr = QRCode.create(payload, { errorCorrectionLevel: 'H' });
  } catch {
    return false;
  }

  const count = qr.modules.size;
  const quiet = 2;
  const cell = size / (count + quiet * 2);
  const fg = options.color || '#1a3f78';

  ctx.save();
  // Crisp pure white background + quiet zone for reliable camera scanning
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x, y, size, size);

  ctx.fillStyle = fg;
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (qr.modules.get(row, col)) {
        const rx = x + (col + quiet) * cell;
        const ry = y + (row + quiet) * cell;
        ctx.fillRect(rx, ry, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }

  // Centered university seal inside safe ECC-H recovery radius (~22% diameter)
  if (typeof drawCenterSeal === 'function') {
    const cx = x + size / 2;
    const cy = y + size / 2;
    const haloR = size * 0.122;
    const sealR = size * 0.106;

    ctx.beginPath();
    ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    drawCenterSeal(cx, cy, sealR);
  }

  ctx.restore();
  return true;
};
