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
  drawGuillochePattern,
  drawPremiumStrap,
  drawRoundedPhoto,
  drawSealImageOrDefault,
  drawTrackedText,
  JRMSU_DEFAULT_DATA,
  splitUniversityTitle
} from './jrmsuShared.js';

export const JRMSU_PRESTIGE_TEMPLATE = {
  id: 'jrmsu-prestige',
  name: 'JRMSU Ivory Prestige',
  optionLabel: 'Ivory Prestige — Minimalist',
  badge: 'Minimal',
  description: 'Swiss-academic porcelain card with royal blue & gold architectural ribbon',
  swatch: ['#faf9f5', '#12357a'],
  orientation: 'portrait',
  width: 1024,
  height: 1624,
  defaultSealUrl: './jrmsu-logo.png',
  defaultLanyard: {
    finish: 'matte',
    metal: 'silver',
    strapColor: '#12357a',
    cornerRadius: 0.12,
    laceMode: 'school'
  },
  defaultData: { ...JRMSU_DEFAULT_DATA },

  renderFront(ctx, data = {}, assets = {}, size = { width: 1024, height: 1624 }) {
    const { width, height } = size;
    const contentCx = 534; // Visual center balanced against the 44px left architectural ribbon

    // 1. Warm porcelain editorial card base
    ctx.fillStyle = '#faf9f5';
    ctx.fillRect(0, 0, width, height);

    // Delicate guilloché waves + large right-offset watermark seal
    drawGuillochePattern(ctx, 44, 280, width - 44, 1080, {
      strokeStyle: 'rgba(18, 53, 122, 0.036)',
      lineWidth: 1.4,
      count: 10
    });
    drawSealImageOrDefault(ctx, assets.seal, 620, 890, 355, { watermark: true, alpha: 0.04 });

    // 2. Signature left vertical architectural ribbon (Royal Heritage Blue + Brushed Gold pinstripe)
    const ribbonGrad = ctx.createLinearGradient(0, 0, 0, height);
    ribbonGrad.addColorStop(0, '#0d2559');
    ribbonGrad.addColorStop(0.5, '#12357a');
    ribbonGrad.addColorStop(1, '#0b1e4a');
    ctx.fillStyle = ribbonGrad;
    ctx.fillRect(0, 0, 36, height);

    ctx.fillStyle = createGoldGradient(ctx, 36, 0, 44, height);
    ctx.fillRect(36, 0, 8, height);

    // 3. Clean editorial header (x = 84..972)
    const sealCx = 162;
    const sealCy = 166;
    const sealR = 78;

    ctx.save();
    ctx.shadowColor = 'rgba(18, 53, 122, 0.16)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 5;
    ctx.beginPath();
    ctx.arc(sealCx, sealCy, sealR + 5, 0, Math.PI * 2);
    ctx.fillStyle = createGoldGradient(ctx, sealCx - 82, sealCy - 82, sealCx + 82, sealCy + 82);
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(sealCx, sealCy, sealR + 2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    drawSealImageOrDefault(ctx, assets.seal, sealCx, sealCy, sealR, { watermark: false, alpha: 1 });

    const textX = 268;
    const textMaxW = width - textX - 48;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    const republic = cleanText(data.republic);
    if (republic) {
      const rSize = fitTextSize(
        ctx,
        republic.toUpperCase(),
        textMaxW - 20,
        17,
        13,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${rSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#64748b';
      drawTrackedText(ctx, republic.toUpperCase(), textX, 100, 2.2, 'left');
    }

    const university = cleanText(data.university);
    let nextY = 196;
    if (university) {
      const lines = splitUniversityTitle(university);
      if (lines.length === 2) {
        const uSize = Math.min(
          fitTextSize(ctx, lines[0], textMaxW, 32, 20, px => `700 ${px}px "Libre Baskerville", Georgia, serif`),
          fitTextSize(ctx, lines[1], textMaxW, 32, 20, px => `700 ${px}px "Libre Baskerville", Georgia, serif`)
        );
        ctx.font = `700 ${uSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#0f2557';
        ctx.fillText(lines[0], textX, 146);
        ctx.fillText(lines[1], textX, 186);
        nextY = 232;
      } else {
        const uSize = fitTextSize(
          ctx,
          university,
          textMaxW,
          33,
          20,
          px => `700 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `700 ${uSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#0f2557';
        ctx.fillText(university, textX, 162);
        nextY = 214;
      }
    }

    const campus = cleanText(data.campus);
    if (campus) {
      const cSize = fitTextSize(
        ctx,
        campus,
        textMaxW,
        24,
        17,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${cSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#12357a';
      ctx.fillText(campus, textX, nextY);
    }

    const motto = cleanText(data.motto);
    if (motto) {
      const mSize = fitTextSize(
        ctx,
        motto,
        textMaxW,
        21,
        14,
        px => `italic 400 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `italic 400 ${mSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#a4232d';
      ctx.fillText(motto, textX, nextY + 38);
    }

    // Precision editorial divider line under header
    ctx.fillStyle = '#e2e6ef';
    ctx.fillRect(88, 308, width - 136, 2);
    ctx.fillStyle = '#12357a';
    ctx.fillRect(88, 308, 152, 3);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(240, 308, 48, 3);

    // 4. Minimal eyebrow pill
    const badgeW = 264;
    const badgeH = 40;
    const badgeX = Math.round(contentCx - badgeW / 2);
    const badgeY = 352;
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 20);
    ctx.fillStyle = '#edf2fb';
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(18, 53, 122, 0.16)';
    ctx.stroke();

    ctx.font = '700 16px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillStyle = '#12357a';
    drawTrackedText(ctx, 'STUDENT ID CARD', contentCx, badgeY + badgeH / 2 + 1, 2.8, 'center');

    // 5. Crisp editorial student portrait with soft lift shadow
    const frameW = 452;
    const frameH = 488;
    const frameX = Math.round(contentCx - frameW / 2);
    const frameY = 424;

    ctx.save();
    ctx.shadowColor = 'rgba(15, 37, 87, 0.14)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 24);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 24);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#12357a';
    ctx.stroke();

    drawRoundedPhoto(ctx, assets.photo, frameX + 10, frameY + 10, frameW - 20, frameH - 20, 16);

    // 6. Student Name + Structured Two-Column Metadata Card (Program | ID Number)
    ctx.textAlign = 'center';
    const fullName = cleanText(data.fullName).toUpperCase();
    if (fullName) {
      const nameSize = fitTextSize(
        ctx,
        fullName,
        840,
        47,
        24,
        px => `800 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `800 ${nameSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#0f172a';
      ctx.fillText(fullName, contentCx, 982);
    }

    // Two-column white specification card
    const metaX = 110;
    const metaY = 1044;
    const metaW = width - 156;
    const metaH = 136;

    ctx.save();
    ctx.shadowColor = 'rgba(15, 37, 87, 0.07)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 4;
    drawRoundedRect(ctx, metaX, metaY, metaW, metaH, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    drawRoundedRect(ctx, metaX, metaY, metaW, metaH, 16);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#d8e0ee';
    ctx.stroke();

    // Vertical column divider
    const splitX = metaX + Math.round(metaW * 0.44);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(splitX, metaY + 24, 1.8, metaH - 48);

    // Left column: Program / Course
    const leftColCx = metaX + (splitX - metaX) / 2;
    ctx.font = '700 16px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillStyle = '#64748b';
    drawTrackedText(ctx, 'PROGRAM', leftColCx, metaY + 40, 2.5, 'center');

    const course = cleanText(data.course).toUpperCase();
    if (course) {
      const cSize = fitTextSize(
        ctx,
        course,
        splitX - metaX - 36,
        38,
        19,
        px => `800 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `800 ${cSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#12357a';
      ctx.fillText(course, leftColCx, metaY + 90);
    }

    // Right column: ID Number
    const rightColCx = splitX + (metaX + metaW - splitX) / 2;
    ctx.font = '700 16px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillStyle = '#64748b';
    drawTrackedText(ctx, 'ID NUMBER', rightColCx, metaY + 40, 2.5, 'center');

    const idNumber = cleanText(data.idNumber);
    if (idNumber) {
      const idSize = fitTextSize(
        ctx,
        idNumber,
        metaX + metaW - splitX - 36,
        35,
        18,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${idSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#0f172a';
      ctx.fillText(idNumber, rightColCx, metaY + 90);
    }

    // 7. Minimalist President Signature Block
    ctx.fillStyle = '#e2e6ef';
    ctx.fillRect(110, 1252, width - 156, 1.5);

    const presidentName = cleanText(data.presidentName);
    if (presidentName) {
      const pSize = fitTextSize(
        ctx,
        presidentName,
        820,
        34,
        20,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${pSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#0f172a';
      ctx.fillText(presidentName, contentCx, 1468);
    }

    const presidentTitle = cleanText(data.presidentTitle);
    if (presidentTitle) {
      const ptSize = fitTextSize(
        ctx,
        presidentTitle,
        780,
        27,
        17,
        px => `italic 400 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `italic 400 ${ptSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#526074';
      ctx.fillText(presidentTitle, contentCx, 1518);
    }

    if (assets.presidentSignature && assets.presidentSignature.width && assets.presidentSignature.height) {
      drawTransformedSignature(
        ctx,
        assets.presidentSignature,
        contentCx,
        1384,
        480,
        136,
        data.signatureAdjustments?.presidentSignature
      );
    } else if (presidentName) {
      drawDefaultSignature(ctx, contentCx, 1384, 420, 114, 0);
    }
  },

  renderBack(ctx, data = {}, assets = {}, size = { width: 1024, height: 1624 }) {
    const { width, height } = size;
    const contentCx = 534;

    // 1. Porcelain editorial surface + matching left Royal Blue & Gold architectural ribbon
    ctx.fillStyle = '#faf9f5';
    ctx.fillRect(0, 0, width, height);

    drawSealImageOrDefault(ctx, assets.seal, contentCx, 830, 335, { watermark: true, alpha: 0.045 });

    const ribbonGrad = ctx.createLinearGradient(0, 0, 0, height);
    ribbonGrad.addColorStop(0, '#0d2559');
    ribbonGrad.addColorStop(0.5, '#12357a');
    ribbonGrad.addColorStop(1, '#0b1e4a');
    ctx.fillStyle = ribbonGrad;
    ctx.fillRect(0, 0, 36, height);

    ctx.fillStyle = createGoldGradient(ctx, 36, 0, 44, height);
    ctx.fillRect(36, 0, 8, height);

    // 2. Editorial Emergency Contact header pill + details card
    const cardX = 88;
    const cardW = width - 136;

    drawRoundedRect(ctx, cardX, 50, cardW, 74, 14);
    ctx.fillStyle = '#12357a';
    ctx.fill();

    // Mini JRMSU logo on left of pill
    ctx.beginPath();
    ctx.arc(cardX + 42, 87, 26, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    drawSealImageOrDefault(ctx, assets.seal, cardX + 42, 87, 24, { watermark: false, alpha: 1 });

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    const emergencyHeader = cleanText(data.emergencyHeader);
    if (emergencyHeader) {
      const ehSize = fitTextSize(
        ctx,
        emergencyHeader,
        cardW - 110,
        27,
        17,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${ehSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(emergencyHeader, contentCx + 18, 88);
    }

    // Structured contact card
    const infoY = 144;
    const infoH = 192;
    drawRoundedRect(ctx, cardX, infoY, cardW, infoH, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = '#d8e0ee';
    ctx.stroke();

    const emergencyName = cleanText(data.emergencyName);
    const emergencyAddress = cleanText(data.emergencyAddress);
    const emergencyPhone = cleanText(data.emergencyPhone);

    let cursorY = infoY + 48;
    if (emergencyName) {
      const nSize = fitTextSize(
        ctx,
        emergencyName,
        cardW - 64,
        31,
        19,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${nSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#0f172a';
      ctx.fillText(emergencyName, contentCx, cursorY);
      cursorY += 42;
    }

    if (emergencyAddress) {
      ctx.font = '500 25px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillStyle = '#334155';
      const addressLines = wrapLines(ctx, emergencyAddress, cardW - 72, 2);
      addressLines.forEach(line => {
        ctx.fillText(line, contentCx, cursorY);
        cursorY += 35;
      });
    }

    if (emergencyPhone) {
      const pSize = fitTextSize(
        ctx,
        emergencyPhone,
        cardW - 72,
        27,
        18,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${pSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#12357a';
      ctx.fillText(emergencyPhone, contentCx, Math.min(infoY + infoH - 26, cursorY + 4));
    }

    // 3. Clean breathing space (356..630) for physical semester sticker

    // 4. Student Signature rule
    const sigLineY = 716;
    ctx.strokeStyle = '#12357a';
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(156, sigLineY);
    ctx.lineTo(width - 108, sigLineY);
    ctx.stroke();

    const sigLabel = cleanText(data.studentSignatureLabel);
    if (sigLabel) {
      ctx.font = '400 30px "Libre Baskerville", Georgia, serif';
      ctx.fillStyle = '#475569';
      ctx.fillText(sigLabel, contentCx, sigLineY + 40);
    }

    if (assets.studentSignature && assets.studentSignature.width && assets.studentSignature.height) {
      drawTransformedSignature(
        ctx,
        assets.studentSignature,
        contentCx,
        sigLineY - 38,
        540,
        154,
        data.signatureAdjustments?.studentSignature
      );
    }

    // 5. Stacked officials
    const drawSignatory = (name, title, sigImage, sigAdjust, baseY, variant) => {
      const cleanName = cleanText(name);
      const cleanTitle = cleanText(title);

      if (cleanName) {
        const sSize = fitTextSize(
          ctx,
          cleanName,
          820,
          32,
          19,
          px => `700 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `700 ${sSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#0f172a';
        ctx.fillText(cleanName, contentCx, baseY + 12);
      }

      if (cleanTitle) {
        const tSize = fitTextSize(
          ctx,
          cleanTitle,
          800,
          28,
          17,
          px => `italic 400 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `italic 400 ${tSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#526074';
        ctx.fillText(cleanTitle, contentCx, baseY + 54);
      }

      if (sigImage && sigImage.width && sigImage.height) {
        drawTransformedSignature(ctx, sigImage, contentCx, baseY - 38, 420, 130, sigAdjust);
      } else if (cleanName) {
        drawDefaultSignature(ctx, contentCx, baseY - 38, 300, 96, variant);
      }
    };

    drawSignatory(
      data.officialOneName,
      data.officialOneTitle,
      assets.officialOneSignature,
      data.signatureAdjustments?.officialOneSignature,
      930,
      1
    );

    ctx.fillStyle = '#d8e0ee';
    ctx.fillRect(contentCx - 96, 1036, 192, 1.5);

    drawSignatory(
      data.officialTwoName,
      data.officialTwoTitle,
      assets.officialTwoSignature,
      data.signatureAdjustments?.officialTwoSignature,
      1160,
      2
    );

    // 6. Bottom structured notice box + QR code
    const barX = 88;
    const barY = 1406;
    const barW = 612;
    const barH = 152;

    drawRoundedRect(ctx, barX, barY, barW, barH, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#c42b37';
    ctx.stroke();

    // Top crimson accent bar inside notice
    ctx.save();
    drawRoundedRect(ctx, barX, barY, barW, barH, 16);
    ctx.clip();
    ctx.fillStyle = '#c42b37';
    ctx.fillRect(barX, barY, barW, 12);
    ctx.restore();

    const barCenterX = barX + barW / 2;
    const noticeTitle = cleanText(data.noticeTitle);
    if (noticeTitle) {
      const ntSize = fitTextSize(
        ctx,
        noticeTitle,
        barW - 44,
        39,
        22,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${ntSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#b91c2b';
      ctx.fillText(noticeTitle, barCenterX, barY + 62);
    }

    const noticeSubtitle = cleanText(data.noticeSubtitle);
    if (noticeSubtitle) {
      const nsSize = fitTextSize(
        ctx,
        noticeSubtitle,
        barW - 44,
        19,
        13,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${nsSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#334155';
      ctx.fillText(noticeSubtitle, barCenterX, barY + 110);
    }

    // Framed QR Code
    const shouldShowQr = data.showQr !== false;
    const qrPayload = cleanText(data.qrValue) || cleanText(data.idNumber);
    if (shouldShowQr && qrPayload) {
      const qrSize = 236;
      const qrX = 736;
      const qrY = 1320;

      drawRoundedRect(ctx, qrX - 10, qrY - 10, qrSize + 20, qrSize + 20, 16);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#d8e0ee';
      ctx.stroke();

      drawScannableQrCode(
        ctx,
        qrPayload,
        qrX,
        qrY,
        qrSize,
        (sealCx, sealCy, sealR) =>
          drawSealImageOrDefault(ctx, assets.seal, sealCx, sealCy, sealR, { watermark: false, alpha: 1 }),
        { color: '#12357a' }
      );
    }
  },

  renderStrap(ctx, data = {}, assets = {}, size = { width: 840, height: 192, strapColor: '#12357a' }) {
    drawPremiumStrap(ctx, data, assets, {
      width: size.width || 840,
      height: size.height || 192,
      strapColor: size.strapColor || '#12357a',
      accentColor: '#d4af37',
      secondaryAccent: 'rgba(255, 255, 255, 0.88)',
      textColor: '#ffffff',
      subTextColor: '#f5dc82',
      sealBg: '#ffffff'
    });
  }
};
