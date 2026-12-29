import { drawCoverImage, drawDefaultSeal, drawPhotoPlaceholder, drawRoundedRect, fitTextSize } from './canvasUtils.js';

export const cleanText = value => (value == null ? '' : String(value).trim());

export const JRMSU_DEFAULT_DATA = {
  republic: 'Republic of the Philippines',
  university: 'JOSE RIZAL MEMORIAL STATE UNIVERSITY',
  campus: 'Tampilisan Campus',
  motto: 'The Premier University in Zamboanga del Norte',
  idNumber: 'TC-23-A-00921',
  fullName: 'ROLDAN J. TURTOR',
  course: 'BSIS',
  presidentName: 'MARIA RIO ABDON-NAGUIT, Ph. D.',
  presidentTitle: 'University President',
  emergencyHeader: 'In case of emergency, please contact:',
  emergencyName: 'Maria Dela Cruz',
  emergencyAddress: 'Poblacion, Tampilisan, Zamboanga del Norte',
  emergencyPhone: '09171234567',
  studentSignatureLabel: "Student's Signature",
  officialOneName: 'GEMARIE B. BAQUILLER, E.M.D',
  officialOneTitle: 'Asso. Dean, Student Affairs & Services',
  officialTwoName: 'DANA FAYE TALAMISAN SALUNDAGUIT, Ed. D',
  officialTwoTitle: 'Campus Director',
  noticeTitle: 'NON-TRANSFERABLE',
  noticeSubtitle: 'VALID ONLY FOR THE SEMESTER AS INITIALED',
  showQr: true,
  qrValue: ''
};

export const drawSealImageOrDefault = (ctx, sealImage, cx, cy, radius, options = {}) => {
  const { watermark = false, alpha = 1 } = options;
  if (sealImage && sealImage.width && sealImage.height) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();
    drawCoverImage(ctx, sealImage, cx - radius, cy - radius, radius * 2, radius * 2, 0.5);
    ctx.restore();
    return;
  }
  drawDefaultSeal(ctx, cx, cy, radius, { watermark, alpha });
};

export const createGoldGradient = (ctx, x0, y0, x1, y1) => {
  const grad = ctx.createLinearGradient(x0, y0, x1, y1);
  grad.addColorStop(0, '#b98b22');
  grad.addColorStop(0.28, '#f0d06e');
  grad.addColorStop(0.54, '#d7ad3c');
  grad.addColorStop(0.8, '#f6de8d');
  grad.addColorStop(1, '#aa7e1d');
  return grad;
};

export const drawTrackedText = (ctx, text, x, y, tracking = 2, align = 'center') => {
  const safe = cleanText(text);
  if (!safe) return;
  ctx.save();
  ctx.textAlign = align;
  if ('letterSpacing' in ctx) {
    ctx.letterSpacing = `${tracking}px`;
  }
  ctx.fillText(safe, x, y);
  ctx.restore();
};

export const drawGuillochePattern = (ctx, x, y, w, h, options = {}) => {
  const { strokeStyle = 'rgba(12, 34, 84, 0.04)', lineWidth = 1.4, count = 9 } = options;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;

  for (let i = 0; i < count; i++) {
    const offset = i * 24;
    ctx.beginPath();
    ctx.moveTo(x - 40, y + h * 0.25 + offset);
    ctx.bezierCurveTo(
      x + w * 0.3,
      y + h * 0.05 + offset * 0.8,
      x + w * 0.68,
      y + h * 0.52 - offset * 0.35,
      x + w + 40,
      y + h * 0.18 + offset
    );
    ctx.stroke();
  }
  ctx.restore();
};

export const drawDiagonalMicroLines = (ctx, x, y, w, h, options = {}) => {
  const { strokeStyle = 'rgba(255, 255, 255, 0.04)', spacing = 22, lineWidth = 1 } = options;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  for (let dx = -h; dx < w + h; dx += spacing) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y);
    ctx.lineTo(x + dx + h, y + h);
    ctx.stroke();
  }
  ctx.restore();
};

export const drawRoundedPhoto = (ctx, photo, x, y, w, h, radius) => {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, radius);
  ctx.clip();
  if (photo && photo.width && photo.height) {
    drawCoverImage(ctx, photo, x, y, w, h, 0.24);
  } else {
    drawPhotoPlaceholder(ctx, x, y, w, h);
  }
  ctx.restore();
};

export const splitUniversityTitle = text => {
  const safe = cleanText(text);
  if (!safe) return [];
  const words = safe.split(/\s+/);
  if (words.length <= 3 || safe.length <= 24) return [safe];
  const midpoint = Math.ceil(words.length / 2);
  return [words.slice(0, midpoint).join(' '), words.slice(midpoint).join(' ')];
};

export const drawPremiumStrap = (ctx, data = {}, assets = {}, options = {}) => {
  const {
    width = 840,
    height = 192,
    strapColor = '#0a1d47',
    accentColor = '#e2be58',
    secondaryAccent = 'rgba(255, 255, 255, 0.72)',
    textColor = '#ffffff',
    subTextColor = '#f1d275',
    sealBg = '#ffffff'
  } = options;

  ctx.fillStyle = strapColor;
  ctx.fillRect(0, 0, width, height);

  // Subtle woven silk sheen
  const sheen = ctx.createLinearGradient(0, 0, 0, height);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.1)');
  sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.01)');
  sheen.addColorStop(1, 'rgba(0, 0, 0, 0.24)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, width, height);

  // Subtle diagonal micro weave
  drawDiagonalMicroLines(ctx, 0, 0, width, height, {
    strokeStyle: 'rgba(255, 255, 255, 0.045)',
    spacing: 28,
    lineWidth: 2
  });

  // Refined top and bottom metallic edge trim
  ctx.fillStyle = accentColor;
  ctx.fillRect(0, 11, width, 7);
  ctx.fillRect(0, height - 18, width, 7);

  ctx.fillStyle = secondaryAccent;
  ctx.fillRect(0, 22, width, 2);
  ctx.fillRect(0, height - 24, width, 2);

  // Geometric angled metallic bars on right tail
  ctx.save();
  ctx.fillStyle = accentColor;
  ctx.beginPath();
  ctx.moveTo(width - 68, 28);
  ctx.lineTo(width - 52, 28);
  ctx.lineTo(width - 78, height - 28);
  ctx.lineTo(width - 94, height - 28);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = secondaryAccent;
  ctx.beginPath();
  ctx.moveTo(width - 38, 28);
  ctx.lineTo(width - 30, 28);
  ctx.lineTo(width - 56, height - 28);
  ctx.lineTo(width - 64, height - 28);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Official JRMSU seal medallion on strap
  const sealX = 104;
  const sealY = height / 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(sealX, sealY, 55, 0, Math.PI * 2);
  ctx.fillStyle = accentColor;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(sealX, sealY, 51, 0, Math.PI * 2);
  ctx.fillStyle = sealBg;
  ctx.fill();
  ctx.restore();
  drawSealImageOrDefault(ctx, assets.seal, sealX, sealY, 48, { watermark: false, alpha: 1 });

  // Institutional lettering
  const textLeft = 186;
  const textMaxW = width - textLeft - 114;
  const univText = (cleanText(data.university) || 'JOSE RIZAL MEMORIAL STATE UNIVERSITY').toUpperCase();
  const campusText = (cleanText(data.campus) || 'TAMPILISAN CAMPUS').toUpperCase();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  const uSize = fitTextSize(
    ctx,
    univText,
    textMaxW,
    34,
    20,
    px => `700 ${px}px "Libre Baskerville", Georgia, serif`
  );
  ctx.font = `700 ${uSize}px "Libre Baskerville", Georgia, serif`;
  ctx.fillStyle = textColor;
  ctx.fillText(univText, textLeft, height * 0.4);

  const subLine = `${campusText}  •  OFFICIAL STUDENT ID`;
  const cSize = fitTextSize(
    ctx,
    subLine,
    textMaxW,
    21,
    14,
    px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
  );
  ctx.font = `700 ${cSize}px "Plus Jakarta Sans", Inter, sans-serif`;
  ctx.fillStyle = subTextColor;
  ctx.fillText(subLine, textLeft, height * 0.69);
};
