import {
  drawCoverImage,
  drawDefaultSeal,
  drawDefaultSignature,
  drawPhotoPlaceholder,
  drawRoundedRect,
  drawScannableQrCode,
  drawTransformedSignature,
  fitTextSize,
  wrapLines
} from './canvasUtils.js';

const cleanText = value => (value == null ? '' : String(value).trim());

const drawSealImageOrDefault = (ctx, sealImage, cx, cy, radius, options = {}) => {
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

const drawRightRoundedRect = (ctx, x, y, w, h, r) => {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
};

export const JRMSU_CLASSIC_TEMPLATE = {
  id: 'jrmsu-classic',
  name: 'JRMSU Classic',
  roleLabel: 'Student',
  categoryLabel: 'Student ID',
  iconKey: 'student',
  orientation: 'portrait',
  width: 1024,
  height: 1440,
  defaultSealUrl: './jrmsu-logo.png',
  fieldLabels: {
    photo: 'Student Photo',
    photoUploadAria: 'Upload student photo',
    idNumber: 'ID Number',
    fullName: 'Full Name',
    course: 'Course / Program',
    signature: 'Student Signature'
  },
  placeholders: {
    idNumber: 'TC-23-A-00921',
    fullName: 'ROLDAN J. TURTOR',
    course: 'BSIS'
  },
  defaultLanyard: {
    finish: 'glossy',
    metal: 'silver',
    strapColor: '#0b3b75',
    cornerRadius: 0.12,
    laceMode: 'school'
  },
  defaultData: {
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
  },

  renderFront(ctx, data = {}, assets = {}, size = { width: 1024, height: 1440 }) {
    const { width, height } = size;
    const cx = width / 2;

    // 1. Top royal-blue header band (0..180) — matches exact reference height (~12.5%)
    const topBlue = ctx.createLinearGradient(0, 0, 0, 180);
    topBlue.addColorStop(0, '#0a88e8');
    topBlue.addColorStop(1, '#0472cf');
    ctx.fillStyle = topBlue;
    ctx.fillRect(0, 0, width, 180);

    // Subtle tiled watermark on top blue header too (matching authentic print)
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, 180);
    ctx.clip();
    for (let col = 0; col < 7; col++) {
      drawSealImageOrDefault(ctx, assets.seal, col * 164 + 68, 90, 52, { watermark: true, alpha: 0.06 });
    }
    ctx.restore();

    // 2. Crisp white divider stripe above yellow banner (180..190)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 180, width, 10);

    // 3. University yellow/gold header banner (190..436)
    const bannerGold = ctx.createLinearGradient(0, 190, 0, 436);
    bannerGold.addColorStop(0, '#fee238');
    bannerGold.addColorStop(0.6, '#f8d41f');
    bannerGold.addColorStop(1, '#f0c512');
    ctx.fillStyle = bannerGold;
    ctx.fillRect(0, 190, width, 246);

    // 4. Official circular JRMSU seal at exact reference size & position (large, overlapping white divider onto top of yellow band)
    ctx.save();
    ctx.shadowColor = 'rgba(0, 24, 68, 0.2)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    drawSealImageOrDefault(ctx, assets.seal, cx, 114, 104, { watermark: false, alpha: 1 });
    ctx.restore();

    // Gold banner typography matching exact reference hierarchy & alignment
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const republic = cleanText(data.republic);
    if (republic) {
      const rSize = fitTextSize(ctx, republic, 900, 35, 22, px => `700 ${px}px "Libre Baskerville", Georgia, serif`);
      ctx.font = `700 ${rSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#534510';
      ctx.fillText(republic, cx, 250);
    }

    const university = cleanText(data.university);
    if (university) {
      const uSize = fitTextSize(
        ctx,
        university,
        960,
        42,
        24,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${uSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#3d330b';
      ctx.fillText(university, cx, 298);
    }

    const campus = cleanText(data.campus);
    if (campus) {
      const cSize = fitTextSize(ctx, campus, 880, 36, 22, px => `700 ${px}px "Libre Baskerville", Georgia, serif`);
      ctx.font = `700 ${cSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#4e4110';
      ctx.fillText(campus, cx, 346);
    }

    const motto = cleanText(data.motto);
    if (motto) {
      const mSize = fitTextSize(ctx, motto, 920, 38, 22, px => `400 ${px}px "UnifrakturMaguntia", Georgia, serif`);
      ctx.font = `400 ${mSize}px "UnifrakturMaguntia", Georgia, serif`;
      ctx.fillStyle = '#d1342c';
      ctx.fillText(motto, cx, 396);
    }

    // 5. Crisp white divider stripe below yellow banner (436..446)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 436, width, 10);

    // 6. Royal blue main body (446..1202)
    const bodyBlue = ctx.createLinearGradient(0, 446, 0, 1202);
    bodyBlue.addColorStop(0, '#0786e6');
    bodyBlue.addColorStop(0.55, '#0572ce');
    bodyBlue.addColorStop(1, '#0462b8');
    ctx.fillStyle = bodyBlue;
    ctx.fillRect(0, 446, width, 756);

    // Repeating circular seal watermark grid clipped to blue body
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 446, width, 756);
    ctx.clip();
    const stepX = 164;
    const stepY = 160;
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 7; col++) {
        const wx = col * stepX + 68;
        const wy = 514 + row * stepY;
        drawSealImageOrDefault(ctx, assets.seal, wx, wy, 56, { watermark: true, alpha: 0.08 });
      }
    }
    ctx.restore();

    // Centered crisp square/vertical 2x2 student photo (sharp edges, matching reference)
    const photoW = 486;
    const photoH = 490;
    const photoX = Math.round((width - photoW) / 2);
    const photoY = 474;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(photoX, photoY, photoW, photoH);

    if (assets.photo && assets.photo.width && assets.photo.height) {
      drawCoverImage(ctx, assets.photo, photoX, photoY, photoW, photoH, 0.25);
    } else {
      drawPhotoPlaceholder(ctx, photoX, photoY, photoW, photoH);
    }

    // Student details below photo (bold crisp white serif matching reference)
    ctx.save();
    ctx.shadowColor = 'rgba(0, 32, 84, 0.25)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 2;

    const idNumber = cleanText(data.idNumber);
    if (idNumber) {
      const idSize = fitTextSize(
        ctx,
        idNumber,
        900,
        42,
        24,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${idSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(idNumber, cx, 1012);
    }

    const fullName = cleanText(data.fullName).toUpperCase();
    if (fullName) {
      const nameSize = fitTextSize(
        ctx,
        fullName,
        920,
        48,
        26,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${nameSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(fullName, cx, 1072);
    }

    const course = cleanText(data.course).toUpperCase();
    if (course) {
      const courseSize = fitTextSize(
        ctx,
        course,
        860,
        46,
        24,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${courseSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(course, cx, 1132);
    }
    ctx.restore();

    // 7. Double white stripe accent above bottom yellow footer (1202..1236) matching reference
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 1202, width, 16);
    ctx.fillStyle = '#066bc4';
    ctx.fillRect(0, 1218, width, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 1228, width, 8);

    // 8. Bottom university yellow footer (1236..1440)
    const footerGold = ctx.createLinearGradient(0, 1236, 0, height);
    footerGold.addColorStop(0, '#fee238');
    footerGold.addColorStop(0.6, '#f8d41f');
    footerGold.addColorStop(1, '#efc210');
    ctx.fillStyle = footerGold;
    ctx.fillRect(0, 1236, width, height - 1236);

    const presidentName = cleanText(data.presidentName);
    if (presidentName) {
      const pSize = fitTextSize(
        ctx,
        presidentName,
        950,
        42,
        22,
        px => `400 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `400 ${pSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#3b320d';
      ctx.fillText(presidentName, cx, 1344);
    }

    const presidentTitle = cleanText(data.presidentTitle);
    if (presidentTitle) {
      const ptSize = fitTextSize(
        ctx,
        presidentTitle,
        880,
        36,
        20,
        px => `400 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `400 ${ptSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#3b320d';
      ctx.fillText(presidentTitle, cx, 1396);
    }

    // President signature drawn OVER top of footer & overlapping name slightly (just like the reference)
    if (assets.presidentSignature && assets.presidentSignature.width && assets.presidentSignature.height) {
      drawTransformedSignature(
        ctx,
        assets.presidentSignature,
        cx,
        1292,
        540,
        148,
        data.signatureAdjustments?.presidentSignature
      );
    } else if (presidentName) {
      drawDefaultSignature(ctx, cx, 1290, 500, 126, 0);
    }
  },

  renderBack(ctx, data = {}, assets = {}, size = { width: 1024, height: 1440 }) {
    const { width, height } = size;
    const cx = width / 2;

    // 1. Clean warm-white back card surface
    ctx.fillStyle = '#fafaf8';
    ctx.fillRect(0, 0, width, height);

    // Large faint centered official university seal watermark matching exact reference scale
    drawSealImageOrDefault(ctx, assets.seal, cx, 780, 360, { watermark: true, alpha: 0.065 });

    // 2. Top crimson rounded pill at exact reference top position (y = 42..110)
    const pillW = 656;
    const pillH = 68;
    const pillX = (width - pillW) / 2;
    const pillY = 42;
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 10);
    ctx.fillStyle = '#d1333b';
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const emergencyHeader = cleanText(data.emergencyHeader);
    if (emergencyHeader) {
      const ehSize = fitTextSize(
        ctx,
        emergencyHeader,
        616,
        30,
        19,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${ehSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(emergencyHeader, cx, pillY + pillH / 2 + 1);
    }

    // 3. Centered emergency contact details right below red pill (y = 148..250)
    const emergencyName = cleanText(data.emergencyName);
    const emergencyAddress = cleanText(data.emergencyAddress);
    const emergencyPhone = cleanText(data.emergencyPhone);

    let cursorY = 148;
    if (emergencyName) {
      const nSize = fitTextSize(
        ctx,
        emergencyName,
        840,
        30,
        20,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${nSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#2d2d2a';
      ctx.fillText(emergencyName, cx, cursorY);
      cursorY += 42;
    }

    if (emergencyAddress) {
      ctx.font = '500 28px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillStyle = '#333330';
      const addressLines = wrapLines(ctx, emergencyAddress, 840, 2);
      addressLines.forEach(line => {
        ctx.fillText(line, cx, cursorY);
        cursorY += 38;
      });
    }

    if (emergencyPhone) {
      const pSize = fitTextSize(
        ctx,
        emergencyPhone,
        780,
        29,
        20,
        px => `500 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `500 ${pSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#2f2f2c';
      ctx.fillText(emergencyPhone, cx, cursorY + 2);
    }

    // 4. Open breathing space (y = 280..570) intentionally left clean for the school's physical ENROLLED sticker

    // 5. Student's Signature line matching reference width (~78% of card width) & vertical position
    const sigLineY = 640;
    ctx.strokeStyle = '#383835';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(112, sigLineY);
    ctx.lineTo(width - 112, sigLineY);
    ctx.stroke();

    const sigLabel = cleanText(data.studentSignatureLabel);
    if (sigLabel) {
      ctx.font = '400 33px "Libre Baskerville", Georgia, serif';
      ctx.fillStyle = '#333330';
      ctx.fillText(sigLabel, cx, sigLineY + 40);
    }

    if (assets.studentSignature && assets.studentSignature.width && assets.studentSignature.height) {
      drawTransformedSignature(
        ctx,
        assets.studentSignature,
        cx,
        sigLineY - 36,
        580,
        164,
        data.signatureAdjustments?.studentSignature
      );
    }

    // 6. Stacked school signatories matching exact reference spacing
    const drawSignatory = (name, title, sigImage, sigAdjust, baseY, variant) => {
      const cleanName = cleanText(name);
      const cleanTitle = cleanText(title);

      if (cleanName) {
        const sSize = fitTextSize(
          ctx,
          cleanName,
          920,
          33,
          20,
          px => `700 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `700 ${sSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#222220';
        ctx.fillText(cleanName, cx, baseY + 12);
      }

      if (cleanTitle) {
        const tSize = fitTextSize(
          ctx,
          cleanTitle,
          900,
          31,
          19,
          px => `italic 400 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `italic 400 ${tSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#3a3a36';
        ctx.fillText(cleanTitle, cx, baseY + 56);
      }

      if (sigImage && sigImage.width && sigImage.height) {
        drawTransformedSignature(ctx, sigImage, cx, baseY - 40, 440, 140, sigAdjust);
      } else if (cleanName) {
        drawDefaultSignature(ctx, cx, baseY - 40, 320, 102, variant);
      }
    };

    drawSignatory(
      data.officialOneName,
      data.officialOneTitle,
      assets.officialOneSignature,
      data.signatureAdjustments?.officialOneSignature,
      844,
      1
    );
    drawSignatory(
      data.officialTwoName,
      data.officialTwoTitle,
      assets.officialTwoSignature,
      data.signatureAdjustments?.officialTwoSignature,
      1060,
      2
    );

    // 7. Bottom-left crimson NON-TRANSFERABLE banner flush to left edge (0..720)
    const barX = 0;
    const barY = 1266;
    const barW = 720;
    const barH = 128;
    drawRightRoundedRect(ctx, barX, barY, barW, barH, 14);
    ctx.fillStyle = '#d1333b';
    ctx.fill();

    const barCenterX = barW / 2;
    const noticeTitle = cleanText(data.noticeTitle);
    if (noticeTitle) {
      const ntSize = fitTextSize(
        ctx,
        noticeTitle,
        barW - 36,
        46,
        24,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${ntSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(noticeTitle, barCenterX, barY + 50);
    }

    const noticeSubtitle = cleanText(data.noticeSubtitle);
    if (noticeSubtitle) {
      const nsSize = fitTextSize(
        ctx,
        noticeSubtitle,
        barW - 36,
        22,
        14,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${nsSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
      ctx.fillText(noticeSubtitle, barCenterX, barY + 96);
    }

    // 8. Scannable JRMSU QR code in bottom-right corner with centered university seal
    const shouldShowQr = data.showQr !== false;
    const qrPayload = cleanText(data.qrValue) || cleanText(data.idNumber);
    if (shouldShowQr && qrPayload) {
      drawScannableQrCode(
        ctx,
        qrPayload,
        742,
        1154,
        252,
        (sealCx, sealCy, sealR) =>
          drawSealImageOrDefault(ctx, assets.seal, sealCx, sealCy, sealR, { watermark: false, alpha: 1 }),
        { color: '#1a3f78' }
      );
    }
  },

  renderStrap(ctx, data = {}, assets = {}, size = { width: 840, height: 192, strapColor: '#0b3b75' }) {
    const width = size.width || 840;
    const height = size.height || 192;
    const baseColor = size.strapColor || '#0b3b75';

    // Base woven university color
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, width, height);

    // Subtle rich sheen across strap width
    const sheen = ctx.createLinearGradient(0, 0, 0, height);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
    sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.02)');
    sheen.addColorStop(1, 'rgba(0, 0, 0, 0.18)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    // Subtle diagonal royal stripes in background
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    for (let x = -height; x < width + height; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 22, 0);
      ctx.lineTo(x + 22 - height * 0.45, height);
      ctx.lineTo(x - height * 0.45, height);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // University gold + white edge trim stripes along both long sides
    ctx.fillStyle = '#f4ca26';
    ctx.fillRect(0, 10, width, 10);
    ctx.fillRect(0, height - 20, width, 10);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillRect(0, 23, width, 3);
    ctx.fillRect(0, height - 26, width, 3);

    // Angled gold accent bars on the right tail of the repeating tile
    ctx.save();
    ctx.fillStyle = '#f4ca26';
    ctx.beginPath();
    ctx.moveTo(width - 74, 28);
    ctx.lineTo(width - 54, 28);
    ctx.lineTo(width - 80, height - 28);
    ctx.lineTo(width - 100, height - 28);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.moveTo(width - 42, 28);
    ctx.lineTo(width - 32, 28);
    ctx.lineTo(width - 58, height - 28);
    ctx.lineTo(width - 68, height - 28);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Official circular seal on the lace
    const sealX = 104;
    const sealY = height / 2;
    ctx.save();
    ctx.beginPath();
    ctx.arc(sealX, sealY, 54, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
    drawSealImageOrDefault(ctx, assets.seal, sealX, sealY, 51, { watermark: false, alpha: 1 });

    // University name + campus lettering running along the lace
    const textLeft = 186;
    const textMaxW = width - textLeft - 118;
    const univText = (cleanText(data.university) || 'JOSE RIZAL MEMORIAL STATE UNIVERSITY').toUpperCase();
    const campusText = (cleanText(data.campus) || 'TAMPILISAN CAMPUS').toUpperCase();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    const uSize = fitTextSize(
      ctx,
      univText,
      textMaxW,
      36,
      22,
      px => `800 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
    );
    ctx.font = `800 ${uSize}px "Plus Jakarta Sans", Inter, sans-serif`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(univText, textLeft, height * 0.4);

    const subLine = `${campusText}  •  THE PREMIER UNIVERSITY`;
    const cSize = fitTextSize(
      ctx,
      subLine,
      textMaxW,
      23,
      15,
      px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
    );
    ctx.font = `700 ${cSize}px "Plus Jakarta Sans", Inter, sans-serif`;
    ctx.fillStyle = '#fae054';
    ctx.fillText(subLine, textLeft, height * 0.69);
  }
};
