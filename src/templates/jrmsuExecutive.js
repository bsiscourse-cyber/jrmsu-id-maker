import {
  drawDefaultSignature,
  drawRoundedRect,
  drawScannableQrCode,
  drawTransformedSignature,
  fitTextSize,
  wrapLines
} from './canvasUtils.js';
import {
  cleanText,
  createGoldGradient,
  drawDiagonalMicroLines,
  drawGuillochePattern,
  drawPremiumStrap,
  drawRoundedPhoto,
  drawSealImageOrDefault,
  drawTrackedText,
  JRMSU_DEFAULT_DATA,
  splitUniversityTitle
} from './jrmsuShared.js';

export const JRMSU_EXECUTIVE_TEMPLATE = {
  id: 'jrmsu-executive',
  name: 'JRMSU Executive',
  optionLabel: 'Executive — Navy & Gold',
  badge: 'Premium',
  description: 'Executive royal navy & brushed gold card with clean alabaster layout',
  swatch: ['#0a1d47', '#d4af37'],
  orientation: 'portrait',
  width: 1024,
  height: 1624,
  defaultSealUrl: './jrmsu-logo.png',
  defaultLanyard: {
    finish: 'glossy',
    metal: 'gold',
    strapColor: '#0a1d47',
    cornerRadius: 0.12,
    laceMode: 'school'
  },
  defaultData: { ...JRMSU_DEFAULT_DATA },

  renderFront(ctx, data = {}, assets = {}, size = { width: 1024, height: 1624 }) {
    const { width, height } = size;
    const cx = width / 2;

    // 1. Refined alabaster porcelain card body
    const bodyBg = ctx.createLinearGradient(0, 320, 0, height);
    bodyBg.addColorStop(0, '#fdfdfb');
    bodyBg.addColorStop(0.55, '#faf9f5');
    bodyBg.addColorStop(1, '#f4f2ea');
    ctx.fillStyle = bodyBg;
    ctx.fillRect(0, 0, width, height);

    // Subtle institutional guilloché waves + centered faint JRMSU watermark on card body
    drawGuillochePattern(ctx, 0, 360, width, 960, {
      strokeStyle: 'rgba(10, 29, 71, 0.036)',
      lineWidth: 1.5,
      count: 10
    });
    drawSealImageOrDefault(ctx, assets.seal, cx, 856, 325, { watermark: true, alpha: 0.042 });

    // 2. Architectural deep midnight-navy header with gentle sculpted bottom sweep
    const headerGrad = ctx.createLinearGradient(0, 0, width, 384);
    headerGrad.addColorStop(0, '#071433');
    headerGrad.addColorStop(0.52, '#0c2356');
    headerGrad.addColorStop(1, '#123170');

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    ctx.lineTo(width, 340);
    ctx.quadraticCurveTo(width * 0.56, 392, 0, 358);
    ctx.closePath();
    ctx.fillStyle = headerGrad;
    ctx.fill();

    // Clip subtle header micro-lines & oversized emblem watermark inside header
    ctx.clip();
    drawDiagonalMicroLines(ctx, 0, 0, width, 396, {
      strokeStyle: 'rgba(241, 210, 117, 0.045)',
      spacing: 24,
      lineWidth: 1.1
    });
    drawSealImageOrDefault(ctx, assets.seal, width - 86, 134, 215, { watermark: true, alpha: 0.06 });
    ctx.restore();

    // Brushed metallic gold curved accent ribbon along header edge
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 358);
    ctx.quadraticCurveTo(width * 0.56, 392, width, 340);
    ctx.lineTo(width, 352);
    ctx.quadraticCurveTo(width * 0.56, 404, 0, 370);
    ctx.closePath();
    ctx.fillStyle = createGoldGradient(ctx, 0, 340, width, 396);
    ctx.fill();
    ctx.restore();

    // 3. Official JRMSU circular seal medallion on left of header
    const sealCx = 166;
    const sealCy = 184;
    const sealR = 88;

    ctx.save();
    ctx.shadowColor = 'rgba(2, 8, 23, 0.42)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.beginPath();
    ctx.arc(sealCx, sealCy, sealR + 10, 0, Math.PI * 2);
    ctx.fillStyle = createGoldGradient(ctx, sealCx - 98, sealCy - 98, sealCx + 98, sealCy + 98);
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(sealCx, sealCy, sealR + 4, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    drawSealImageOrDefault(ctx, assets.seal, sealCx, sealCy, sealR, { watermark: false, alpha: 1 });

    // 4. Crisp left-aligned institutional header lockup
    const textX = 288;
    const textMaxW = width - textX - 48;
    ctx.textBaseline = 'middle';

    const republic = cleanText(data.republic);
    if (republic) {
      const rSize = fitTextSize(
        ctx,
        republic.toUpperCase(),
        textMaxW - 24,
        19,
        13,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${rSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#e9cf7b';
      drawTrackedText(ctx, republic.toUpperCase(), textX, 104, 2.4, 'left');
    }

    const university = cleanText(data.university);
    let afterUnivY = 198;
    if (university) {
      const lines = splitUniversityTitle(university);
      if (lines.length === 2) {
        const uSize = Math.min(
          fitTextSize(ctx, lines[0], textMaxW, 33, 21, px => `700 ${px}px "Libre Baskerville", Georgia, serif`),
          fitTextSize(ctx, lines[1], textMaxW, 33, 21, px => `700 ${px}px "Libre Baskerville", Georgia, serif`)
        );
        ctx.font = `700 ${uSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.fillText(lines[0], textX, 152);
        ctx.fillText(lines[1], textX, 194);
        afterUnivY = 242;
      } else {
        const uSize = fitTextSize(
          ctx,
          university,
          textMaxW,
          34,
          21,
          px => `700 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `700 ${uSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.fillText(university, textX, 166);
        afterUnivY = 222;
      }
    }

    const campus = cleanText(data.campus);
    if (campus) {
      const cSize = fitTextSize(
        ctx,
        campus,
        textMaxW,
        26,
        18,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${cSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#f3d77f';
      ctx.textAlign = 'left';
      ctx.fillText(campus, textX, afterUnivY);
    }

    // Subtle gold hairline bar under campus
    ctx.fillStyle = 'rgba(243, 215, 127, 0.55)';
    ctx.fillRect(textX, afterUnivY + 24, 72, 2.5);

    const motto = cleanText(data.motto);
    if (motto) {
      const mSize = fitTextSize(
        ctx,
        motto,
        textMaxW,
        22,
        15,
        px => `italic 400 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `italic 400 ${mSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = 'rgba(230, 238, 252, 0.92)';
      ctx.textAlign = 'left';
      ctx.fillText(motto, textX, afterUnivY + 50);
    }

    // 5. Eyebrow institutional badge above portrait
    ctx.textAlign = 'center';
    ctx.font = '700 18px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillStyle = '#0e2860';
    drawTrackedText(ctx, 'OFFICIAL STUDENT IDENTIFICATION', cx, 428, 3.2, 'center');

    const lineGradLeft = ctx.createLinearGradient(88, 428, 238, 428);
    lineGradLeft.addColorStop(0, 'rgba(212, 175, 55, 0)');
    lineGradLeft.addColorStop(1, 'rgba(212, 175, 55, 0.9)');
    ctx.fillStyle = lineGradLeft;
    ctx.fillRect(88, 427, 150, 2);

    const lineGradRight = ctx.createLinearGradient(width - 238, 428, width - 88, 428);
    lineGradRight.addColorStop(0, 'rgba(212, 175, 55, 0.9)');
    lineGradRight.addColorStop(1, 'rgba(212, 175, 55, 0)');
    ctx.fillStyle = lineGradRight;
    ctx.fillRect(width - 238, 427, 150, 2);

    // 6. Elevated rounded student photo portrait with brushed-gold bezel & crisp white mat
    const frameW = 460;
    const frameH = 496;
    const frameX = Math.round((width - frameW) / 2);
    const frameY = 472;

    ctx.save();
    ctx.shadowColor = 'rgba(10, 29, 71, 0.16)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 14;
    drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 28);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    // Brushed gold outer rim
    ctx.save();
    drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 28);
    ctx.lineWidth = 4;
    ctx.strokeStyle = createGoldGradient(ctx, frameX, frameY, frameX + frameW, frameY + frameH);
    ctx.stroke();
    ctx.restore();

    // Inner photo inside clean white photographic mat
    const mat = 12;
    drawRoundedPhoto(ctx, assets.photo, frameX + mat, frameY + mat, frameW - mat * 2, frameH - mat * 2, 18);

    // Subtle inner hairline stroke on photo
    ctx.save();
    drawRoundedRect(ctx, frameX + mat, frameY + mat, frameW - mat * 2, frameH - mat * 2, 18);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(10, 29, 71, 0.12)';
    ctx.stroke();
    ctx.restore();

    // 7. Student identity block — generous CR80 vertical rhythm
    const fullName = cleanText(data.fullName).toUpperCase();
    if (fullName) {
      const nameSize = fitTextSize(
        ctx,
        fullName,
        900,
        48,
        24,
        px => `800 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `800 ${nameSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#0a1d47';
      ctx.textAlign = 'center';
      ctx.fillText(fullName, cx, 1034);
    }

    const course = cleanText(data.course).toUpperCase();
    if (course) {
      const courseSize = fitTextSize(
        ctx,
        course,
        660,
        29,
        18,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${courseSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      const measured = ctx.measureText(course).width;
      const pillW = Math.min(760, Math.max(220, measured + 96));
      const pillH = 54;
      const pillX = Math.round(cx - pillW / 2);
      const pillY = 1082;

      const pillGrad = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY);
      pillGrad.addColorStop(0, '#0a1d47');
      pillGrad.addColorStop(0.5, '#123170');
      pillGrad.addColorStop(1, '#0a1d47');

      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 27);
      ctx.fillStyle = pillGrad;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = createGoldGradient(ctx, pillX, pillY, pillX + pillW, pillY);
      ctx.stroke();

      ctx.fillStyle = '#f5da80';
      drawTrackedText(ctx, course, cx, pillY + pillH / 2 + 1, 2.6, 'center');
    }

    const idNumber = cleanText(data.idNumber);
    if (idNumber) {
      ctx.font = '700 18px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillStyle = '#64748b';
      drawTrackedText(ctx, 'STUDENT ID NUMBER', cx, 1180, 2.8, 'center');

      const idSize = fitTextSize(
        ctx,
        idNumber,
        820,
        38,
        22,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${idSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#0e2860';
      drawTrackedText(ctx, idNumber, cx, 1226, 2, 'center');
    }

    // 8. Signature & President executive footer strip (light warm champagne surface for dark-ink signature clarity)
    const footerTop = 1304;
    ctx.fillStyle = '#f5f2e8';
    ctx.fillRect(0, footerTop, width, height - footerTop - 32);

    // Subtle hairline gold separator above signature zone
    ctx.fillStyle = createGoldGradient(ctx, 120, footerTop, width - 120, footerTop);
    ctx.fillRect(0, footerTop, width, 2.5);

    const presidentName = cleanText(data.presidentName);
    if (presidentName) {
      const pSize = fitTextSize(
        ctx,
        presidentName,
        900,
        34,
        20,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${pSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#0a1d47';
      ctx.textAlign = 'center';
      ctx.fillText(presidentName, cx, 1480);
    }

    const presidentTitle = cleanText(data.presidentTitle);
    if (presidentTitle) {
      const ptSize = fitTextSize(
        ctx,
        presidentTitle,
        840,
        27,
        17,
        px => `italic 400 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `italic 400 ${ptSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#475569';
      ctx.textAlign = 'center';
      ctx.fillText(presidentTitle, cx, 1528);
    }

    if (assets.presidentSignature && assets.presidentSignature.width && assets.presidentSignature.height) {
      drawTransformedSignature(
        ctx,
        assets.presidentSignature,
        cx,
        1402,
        490,
        140,
        data.signatureAdjustments?.presidentSignature
      );
    } else if (presidentName) {
      drawDefaultSignature(ctx, cx, 1402, 430, 114, 0);
    }

    // Bottom deep navy + gold foil frame strip
    ctx.fillStyle = createGoldGradient(ctx, 0, height - 36, width, height - 36);
    ctx.fillRect(0, height - 36, width, 5);
    ctx.fillStyle = '#0a1d47';
    ctx.fillRect(0, height - 31, width, 31);
  },

  renderBack(ctx, data = {}, assets = {}, size = { width: 1024, height: 1624 }) {
    const { width, height } = size;
    const cx = width / 2;

    // 1. Clean porcelain back surface with faint watermark & guilloché waves
    ctx.fillStyle = '#fcfbf8';
    ctx.fillRect(0, 0, width, height);

    drawGuillochePattern(ctx, 0, 160, width, 1140, {
      strokeStyle: 'rgba(10, 29, 71, 0.032)',
      lineWidth: 1.4,
      count: 10
    });
    drawSealImageOrDefault(ctx, assets.seal, cx, 830, 335, { watermark: true, alpha: 0.048 });

    // 2. Top navy institutional header bar with small JRMSU crest & emergency heading
    const topGrad = ctx.createLinearGradient(0, 0, width, 130);
    topGrad.addColorStop(0, '#071433');
    topGrad.addColorStop(0.55, '#0c2356');
    topGrad.addColorStop(1, '#123170');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, width, 126);

    ctx.fillStyle = createGoldGradient(ctx, 0, 126, width, 126);
    ctx.fillRect(0, 126, width, 6);

    // Small circular JRMSU seal on left of back header
    ctx.beginPath();
    ctx.arc(88, 63, 40, 0, Math.PI * 2);
    ctx.fillStyle = '#e7c666';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(88, 63, 37, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    drawSealImageOrDefault(ctx, assets.seal, 88, 63, 35, { watermark: false, alpha: 1 });

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    const emergencyHeader = cleanText(data.emergencyHeader);
    if (emergencyHeader) {
      const ehSize = fitTextSize(
        ctx,
        emergencyHeader,
        760,
        29,
        18,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${ehSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(emergencyHeader, cx + 28, 64);
    }

    // 3. Elevated Emergency Contact card
    const cardX = 72;
    const cardY = 160;
    const cardW = width - 144;
    const cardH = 198;

    ctx.save();
    ctx.shadowColor = 'rgba(10, 29, 71, 0.08)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 18);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 18);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(10, 29, 71, 0.12)';
    ctx.stroke();

    // Left navy + gold accent bar clipped to card
    ctx.save();
    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 18);
    ctx.clip();
    ctx.fillStyle = '#0c2356';
    ctx.fillRect(cardX, cardY, 10, cardH);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(cardX + 10, cardY, 4, cardH);
    ctx.restore();

    const emergencyName = cleanText(data.emergencyName);
    const emergencyAddress = cleanText(data.emergencyAddress);
    const emergencyPhone = cleanText(data.emergencyPhone);

    let cursorY = cardY + 48;
    if (emergencyName) {
      const nSize = fitTextSize(
        ctx,
        emergencyName,
        cardW - 84,
        32,
        20,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${nSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#0a1d47';
      ctx.fillText(emergencyName, cx + 6, cursorY);
      cursorY += 42;
    }

    if (emergencyAddress) {
      ctx.font = '500 26px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillStyle = '#334155';
      const addressLines = wrapLines(ctx, emergencyAddress, cardW - 96, 2);
      addressLines.forEach(line => {
        ctx.fillText(line, cx + 6, cursorY);
        cursorY += 36;
      });
    }

    if (emergencyPhone) {
      const pSize = fitTextSize(
        ctx,
        emergencyPhone,
        cardW - 96,
        28,
        19,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${pSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#123170';
      ctx.fillText(emergencyPhone, cx + 6, Math.min(cardY + cardH - 28, cursorY + 4));
    }

    // 4. Clean open breathing space (y = 374..636) reserved for physical semester/enrolled validation sticker

    // 5. Student's Signature line
    const sigLineY = 720;
    ctx.strokeStyle = '#0c2356';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(128, sigLineY);
    ctx.lineTo(width - 128, sigLineY);
    ctx.stroke();

    const sigLabel = cleanText(data.studentSignatureLabel);
    if (sigLabel) {
      ctx.font = '400 31px "Libre Baskerville", Georgia, serif';
      ctx.fillStyle = '#475569';
      ctx.fillText(sigLabel, cx, sigLineY + 40);
    }

    if (assets.studentSignature && assets.studentSignature.width && assets.studentSignature.height) {
      drawTransformedSignature(
        ctx,
        assets.studentSignature,
        cx,
        sigLineY - 38,
        560,
        158,
        data.signatureAdjustments?.studentSignature
      );
    }

    // 6. Stacked official signatories
    const drawSignatory = (name, title, sigImage, sigAdjust, baseY, variant) => {
      const cleanName = cleanText(name);
      const cleanTitle = cleanText(title);

      if (cleanName) {
        const sSize = fitTextSize(
          ctx,
          cleanName,
          880,
          32,
          20,
          px => `700 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `700 ${sSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#0a1d47';
        ctx.fillText(cleanName, cx, baseY + 12);
      }

      if (cleanTitle) {
        const tSize = fitTextSize(
          ctx,
          cleanTitle,
          860,
          29,
          18,
          px => `italic 400 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `italic 400 ${tSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#475569';
        ctx.fillText(cleanTitle, cx, baseY + 54);
      }

      if (sigImage && sigImage.width && sigImage.height) {
        drawTransformedSignature(ctx, sigImage, cx, baseY - 38, 430, 134, sigAdjust);
      } else if (cleanName) {
        drawDefaultSignature(ctx, cx, baseY - 38, 310, 98, variant);
      }
    };

    drawSignatory(
      data.officialOneName,
      data.officialOneTitle,
      assets.officialOneSignature,
      data.signatureAdjustments?.officialOneSignature,
      934,
      1
    );

    // Subtle gold divider rule between signatories
    ctx.fillStyle = 'rgba(212, 175, 55, 0.55)';
    ctx.fillRect(cx - 84, 1040, 168, 1.5);

    drawSignatory(
      data.officialTwoName,
      data.officialTwoTitle,
      assets.officialTwoSignature,
      data.signatureAdjustments?.officialTwoSignature,
      1166,
      2
    );

    // 7. Bottom-left executive NON-TRANSFERABLE notice block
    const barX = 48;
    const barY = 1404;
    const barW = 648;
    const barH = 148;

    drawRoundedRect(ctx, barX, barY, barW, barH, 16);
    ctx.fillStyle = '#0a1d47';
    ctx.fill();

    // Left crimson & gold accent bar inside notice card
    ctx.save();
    drawRoundedRect(ctx, barX, barY, barW, barH, 16);
    ctx.clip();
    ctx.fillStyle = '#c42b37';
    ctx.fillRect(barX, barY, 14, barH);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(barX + 14, barY, 4, barH);
    ctx.restore();

    const barCenterX = barX + 18 + (barW - 18) / 2;
    const noticeTitle = cleanText(data.noticeTitle);
    if (noticeTitle) {
      const ntSize = fitTextSize(
        ctx,
        noticeTitle,
        barW - 58,
        40,
        22,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${ntSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#f3d67d';
      ctx.fillText(noticeTitle, barCenterX, barY + 54);
    }

    const noticeSubtitle = cleanText(data.noticeSubtitle);
    if (noticeSubtitle) {
      const nsSize = fitTextSize(
        ctx,
        noticeSubtitle,
        barW - 58,
        20,
        13,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${nsSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = 'rgba(241, 245, 249, 0.92)';
      ctx.fillText(noticeSubtitle, barCenterX, barY + 104);
    }

    // 8. Framed scannable QR code in bottom-right corner with centered JRMSU logo
    const shouldShowQr = data.showQr !== false;
    const qrPayload = cleanText(data.qrValue) || cleanText(data.idNumber);
    if (shouldShowQr && qrPayload) {
      const qrSize = 240;
      const qrX = 732;
      const qrY = 1312;

      ctx.save();
      ctx.shadowColor = 'rgba(10, 29, 71, 0.1)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 4;
      drawRoundedRect(ctx, qrX - 10, qrY - 10, qrSize + 20, qrSize + 20, 18);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();

      drawRoundedRect(ctx, qrX - 10, qrY - 10, qrSize + 20, qrSize + 20, 18);
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.72)';
      ctx.stroke();

      drawScannableQrCode(
        ctx,
        qrPayload,
        qrX,
        qrY,
        qrSize,
        (sealCx, sealCy, sealR) =>
          drawSealImageOrDefault(ctx, assets.seal, sealCx, sealCy, sealR, { watermark: false, alpha: 1 }),
        { color: '#0a1d47' }
      );
    }

    // Bottom navy & gold security border strip
    ctx.fillStyle = createGoldGradient(ctx, 0, height - 30, width, height - 30);
    ctx.fillRect(0, height - 30, width, 4);
    ctx.fillStyle = '#0a1d47';
    ctx.fillRect(0, height - 26, width, 26);
  },

  renderStrap(ctx, data = {}, assets = {}, size = { width: 840, height: 192, strapColor: '#0a1d47' }) {
    drawPremiumStrap(ctx, data, assets, {
      width: size.width || 840,
      height: size.height || 192,
      strapColor: size.strapColor || '#0a1d47',
      accentColor: '#e2be58',
      secondaryAccent: 'rgba(255, 255, 255, 0.75)',
      textColor: '#ffffff',
      subTextColor: '#f3d77f',
      sealBg: '#ffffff'
    });
  }
};
