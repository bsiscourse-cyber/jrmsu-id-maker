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
  JRMSU_DEFAULT_DATA
} from './jrmsuShared.js';

export const JRMSU_OBSIDIAN_TEMPLATE = {
  id: 'jrmsu-obsidian',
  name: 'JRMSU Obsidian Gold',
  optionLabel: 'Obsidian Gold — Dark Luxury',
  badge: 'Luxury',
  description: 'Obsidian midnight & metallic gold honors-grade executive ID',
  swatch: ['#0d1526', '#e5be4f'],
  orientation: 'portrait',
  width: 1024,
  height: 1624,
  defaultSealUrl: './jrmsu-logo.png',
  defaultLanyard: {
    finish: 'metallic',
    metal: 'gold',
    strapColor: '#0d1526',
    cornerRadius: 0.12,
    laceMode: 'school'
  },
  defaultData: { ...JRMSU_DEFAULT_DATA },

  renderFront(ctx, data = {}, assets = {}, size = { width: 1024, height: 1624 }) {
    const { width, height } = size;
    const cx = width / 2;

    // 1. Deep obsidian-midnight luxury card surface
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#070d1a');
    bgGrad.addColorStop(0.45, '#101d39');
    bgGrad.addColorStop(1, '#080e1c');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle radial spotlight behind seal and portrait
    const halo = ctx.createRadialGradient(cx, 420, 40, cx, 480, 680);
    halo.addColorStop(0, 'rgba(229, 190, 79, 0.14)');
    halo.addColorStop(0.55, 'rgba(30, 58, 122, 0.08)');
    halo.addColorStop(1, 'rgba(7, 13, 26, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, width, height);

    // Architectural gold micro-hatch & guilloché lines
    drawDiagonalMicroLines(ctx, 0, 0, width, height, {
      strokeStyle: 'rgba(229, 190, 79, 0.036)',
      spacing: 28,
      lineWidth: 1
    });
    drawGuillochePattern(ctx, 0, 400, width, 860, {
      strokeStyle: 'rgba(243, 213, 122, 0.05)',
      lineWidth: 1.2,
      count: 9
    });

    // Large embossed watermark seal in center background
    drawSealImageOrDefault(ctx, assets.seal, cx, 810, 355, { watermark: true, alpha: 0.05 });

    // Double hairline metallic gold inner frame
    const goldFrame = createGoldGradient(ctx, 24, 24, width - 24, height - 24);
    ctx.save();
    drawRoundedRect(ctx, 24, 24, width - 48, height - 48, 28);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = goldFrame;
    ctx.globalAlpha = 0.65;
    ctx.stroke();

    drawRoundedRect(ctx, 34, 34, width - 68, height - 68, 22);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(243, 213, 122, 0.28)';
    ctx.stroke();
    ctx.restore();

    // 2. Centered Imperial JRMSU Seal with luminous gold double bezel
    const sealCy = 152;
    const sealR = 82;

    ctx.save();
    ctx.shadowColor = 'rgba(229, 190, 79, 0.28)';
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.arc(cx, sealCy, sealR + 10, 0, Math.PI * 2);
    ctx.fillStyle = createGoldGradient(ctx, cx - 94, sealCy - 94, cx + 94, sealCy + 94);
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(cx, sealCy, sealR + 4, 0, Math.PI * 2);
    ctx.fillStyle = '#0b1428';
    ctx.fill();

    drawSealImageOrDefault(ctx, assets.seal, cx, sealCy, sealR, { watermark: false, alpha: 1 });

    // 3. Centered luxury serif institutional typography
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const republic = cleanText(data.republic);
    if (republic) {
      const rSize = fitTextSize(
        ctx,
        republic.toUpperCase(),
        840,
        19,
        14,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${rSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#e5c66c';
      drawTrackedText(ctx, republic.toUpperCase(), cx, 272, 3, 'center');
    }

    const university = cleanText(data.university);
    if (university) {
      const uSize = fitTextSize(
        ctx,
        university,
        900,
        35,
        21,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${uSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(university, cx, 320);
    }

    const campus = cleanText(data.campus);
    if (campus) {
      const cSize = fitTextSize(
        ctx,
        campus,
        820,
        26,
        18,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${cSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#f4d981';
      ctx.fillText(campus, cx, 364);
    }

    const motto = cleanText(data.motto);
    if (motto) {
      const mSize = fitTextSize(
        ctx,
        motto,
        840,
        22,
        15,
        px => `italic 400 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `italic 400 ${mSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = 'rgba(214, 224, 245, 0.88)';
      ctx.fillText(motto, cx, 404);
    }

    // Ornamental gold diamond rule separating header from portrait
    const ruleY = 440;
    const ruleLeft = ctx.createLinearGradient(120, ruleY, cx - 22, ruleY);
    ruleLeft.addColorStop(0, 'rgba(229, 190, 79, 0)');
    ruleLeft.addColorStop(1, 'rgba(229, 190, 79, 0.85)');
    ctx.fillStyle = ruleLeft;
    ctx.fillRect(120, ruleY - 1, cx - 142, 2);

    const ruleRight = ctx.createLinearGradient(cx + 22, ruleY, width - 120, ruleY);
    ruleRight.addColorStop(0, 'rgba(229, 190, 79, 0.85)');
    ruleRight.addColorStop(1, 'rgba(229, 190, 79, 0)');
    ctx.fillStyle = ruleRight;
    ctx.fillRect(cx + 22, ruleY - 1, width - cx - 142, 2);

    ctx.save();
    ctx.translate(cx, ruleY);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#f2d374';
    ctx.fillRect(-6, -6, 12, 12);
    ctx.restore();

    // 4. Brushed metallic gold portrait frame
    const frameW = 452;
    const frameH = 486;
    const frameX = Math.round((width - frameW) / 2);
    const frameY = 476;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetY = 14;
    drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 26);
    ctx.fillStyle = createGoldGradient(ctx, frameX, frameY, frameX + frameW, frameY + frameH);
    ctx.fill();
    ctx.restore();

    // Dark hairline reveal + photo
    drawRoundedRect(ctx, frameX + 6, frameY + 6, frameW - 12, frameH - 12, 21);
    ctx.fillStyle = '#0b1428';
    ctx.fill();

    drawRoundedPhoto(ctx, assets.photo, frameX + 12, frameY + 12, frameW - 24, frameH - 24, 17);

    // 5. High-contrast student identity typography
    const fullName = cleanText(data.fullName).toUpperCase();
    if (fullName) {
      const nameSize = fitTextSize(
        ctx,
        fullName,
        880,
        47,
        24,
        px => `800 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `800 ${nameSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.fillText(fullName, cx, 1026);
    }

    const course = cleanText(data.course).toUpperCase();
    if (course) {
      const courseSize = fitTextSize(
        ctx,
        course,
        640,
        28,
        18,
        px => `800 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `800 ${courseSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      const pillW = Math.min(720, Math.max(216, ctx.measureText(course).width + 96));
      const pillH = 52;
      const pillX = Math.round(cx - pillW / 2);
      const pillY = 1074;

      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 26);
      ctx.fillStyle = createGoldGradient(ctx, pillX, pillY, pillX + pillW, pillY + pillH);
      ctx.fill();

      ctx.fillStyle = '#091122';
      drawTrackedText(ctx, course, cx, pillY + pillH / 2 + 1, 2.4, 'center');
    }

    const idNumber = cleanText(data.idNumber);
    if (idNumber) {
      const barW = 486;
      const barH = 58;
      const barX = Math.round(cx - barW / 2);
      const barY = 1160;

      drawRoundedRect(ctx, barX, barY, barW, barH, 14);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = 'rgba(243, 213, 122, 0.42)';
      ctx.stroke();

      const idSize = fitTextSize(
        ctx,
        idNumber,
        barW - 44,
        34,
        20,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${idSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#f6df90';
      drawTrackedText(ctx, idNumber, cx, barY + barH / 2 + 1, 2.4, 'center');
    }

    // 6. Embedded Warm-Ivory Executive Signature Plate (ensures dark-ink signatures remain razor sharp!)
    const plateX = 64;
    const plateY = 1280;
    const plateW = width - 128;
    const plateH = 274;

    drawRoundedRect(ctx, plateX, plateY, plateW, plateH, 20);
    ctx.fillStyle = '#f8f6ef';
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = createGoldGradient(ctx, plateX, plateY, plateX + plateW, plateY + plateH);
    ctx.stroke();

    const presidentName = cleanText(data.presidentName);
    if (presidentName) {
      const pSize = fitTextSize(
        ctx,
        presidentName,
        plateW - 56,
        34,
        19,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${pSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#0b1428';
      ctx.textAlign = 'center';
      ctx.fillText(presidentName, cx, plateY + 180);
    }

    const presidentTitle = cleanText(data.presidentTitle);
    if (presidentTitle) {
      const ptSize = fitTextSize(
        ctx,
        presidentTitle,
        plateW - 56,
        26,
        16,
        px => `italic 400 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `italic 400 ${ptSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#475569';
      ctx.textAlign = 'center';
      ctx.fillText(presidentTitle, cx, plateY + 226);
    }

    if (assets.presidentSignature && assets.presidentSignature.width && assets.presidentSignature.height) {
      drawTransformedSignature(
        ctx,
        assets.presidentSignature,
        cx,
        plateY + 98,
        480,
        136,
        data.signatureAdjustments?.presidentSignature
      );
    } else if (presidentName) {
      drawDefaultSignature(ctx, cx, plateY + 98, 420, 112, 0);
    }
  },

  renderBack(ctx, data = {}, assets = {}, size = { width: 1024, height: 1624 }) {
    const { width, height } = size;
    const cx = width / 2;

    // 1. Obsidian midnight outer frame
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#070d1a');
    bgGrad.addColorStop(0.5, '#0f1b35');
    bgGrad.addColorStop(1, '#070d1a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    drawDiagonalMicroLines(ctx, 0, 0, width, height, {
      strokeStyle: 'rgba(229, 190, 79, 0.035)',
      spacing: 28,
      lineWidth: 1
    });

    // 2. Top Obsidian header with JRMSU seal & emergency label
    ctx.beginPath();
    ctx.arc(92, 78, 41, 0, Math.PI * 2);
    ctx.fillStyle = createGoldGradient(ctx, 50, 36, 134, 120);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(92, 78, 37, 0, Math.PI * 2);
    ctx.fillStyle = '#0b1428';
    ctx.fill();
    drawSealImageOrDefault(ctx, assets.seal, 92, 78, 35, { watermark: false, alpha: 1 });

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
      ctx.fillStyle = '#f5da80';
      ctx.fillText(emergencyHeader, cx + 28, 79);
    }

    // 3. Crisp warm-ivory readability panel for contact info, validation sticker, & dark-ink signatures
    const sheetX = 44;
    const sheetY = 152;
    const sheetW = width - 88;
    const sheetH = 1112;

    drawRoundedRect(ctx, sheetX, sheetY, sheetW, sheetH, 22);
    ctx.fillStyle = '#f8f6ef';
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = createGoldGradient(ctx, sheetX, sheetY, sheetX + sheetW, sheetY + sheetH);
    ctx.stroke();

    // Subtle watermark inside ivory sheet
    ctx.save();
    drawRoundedRect(ctx, sheetX, sheetY, sheetW, sheetH, 22);
    ctx.clip();
    drawSealImageOrDefault(ctx, assets.seal, cx, sheetY + 610, 325, { watermark: true, alpha: 0.05 });
    ctx.restore();

    // Emergency Contact info at top of ivory sheet
    const emergencyName = cleanText(data.emergencyName);
    const emergencyAddress = cleanText(data.emergencyAddress);
    const emergencyPhone = cleanText(data.emergencyPhone);

    let cursorY = sheetY + 56;
    if (emergencyName) {
      const nSize = fitTextSize(
        ctx,
        emergencyName,
        sheetW - 96,
        32,
        20,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${nSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#0b1428';
      ctx.fillText(emergencyName, cx, cursorY);
      cursorY += 44;
    }

    if (emergencyAddress) {
      ctx.font = '500 26px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillStyle = '#334155';
      const addressLines = wrapLines(ctx, emergencyAddress, sheetW - 108, 2);
      addressLines.forEach(line => {
        ctx.fillText(line, cx, cursorY);
        cursorY += 36;
      });
    }

    if (emergencyPhone) {
      const pSize = fitTextSize(
        ctx,
        emergencyPhone,
        sheetW - 108,
        28,
        19,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${pSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#142b5e';
      ctx.fillText(emergencyPhone, cx, cursorY + 4);
    }

    // Subtle gold divider beneath emergency block
    ctx.fillStyle = 'rgba(185, 139, 34, 0.35)';
    ctx.fillRect(sheetX + 72, sheetY + 216, sheetW - 144, 1.5);

    // Clean space reserved for physical semester sticker

    // Student Signature line
    const sigLineY = 716;
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(140, sigLineY);
    ctx.lineTo(width - 140, sigLineY);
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
        540,
        152,
        data.signatureAdjustments?.studentSignature
      );
    }

    // Stacked signatories
    const drawSignatory = (name, title, sigImage, sigAdjust, baseY, variant) => {
      const cleanName = cleanText(name);
      const cleanTitle = cleanText(title);

      if (cleanName) {
        const sSize = fitTextSize(
          ctx,
          cleanName,
          sheetW - 64,
          32,
          20,
          px => `700 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `700 ${sSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#0b1428';
        ctx.fillText(cleanName, cx, baseY + 12);
      }

      if (cleanTitle) {
        const tSize = fitTextSize(
          ctx,
          cleanTitle,
          sheetW - 64,
          28,
          17,
          px => `italic 400 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `italic 400 ${tSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#475569';
        ctx.fillText(cleanTitle, cx, baseY + 54);
      }

      if (sigImage && sigImage.width && sigImage.height) {
        drawTransformedSignature(ctx, sigImage, cx, baseY - 38, 420, 130, sigAdjust);
      } else if (cleanName) {
        drawDefaultSignature(ctx, cx, baseY - 38, 300, 96, variant);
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

    ctx.fillStyle = 'rgba(185, 139, 34, 0.45)';
    ctx.fillRect(cx - 80, 1036, 160, 1.5);

    drawSignatory(
      data.officialTwoName,
      data.officialTwoTitle,
      assets.officialTwoSignature,
      data.signatureAdjustments?.officialTwoSignature,
      1158,
      2
    );

    // 4. Bottom obsidian security deck — Gold-framed notice + crisp QR code
    const barX = 44;
    const barY = 1368;
    const barW = 648;
    const barH = 176;

    drawRoundedRect(ctx, barX, barY, barW, barH, 18);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = createGoldGradient(ctx, barX, barY, barX + barW, barY + barH);
    ctx.stroke();

    const barCenterX = barX + barW / 2;
    const noticeTitle = cleanText(data.noticeTitle);
    if (noticeTitle) {
      const ntSize = fitTextSize(
        ctx,
        noticeTitle,
        barW - 44,
        40,
        22,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${ntSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#f5da80';
      ctx.fillText(noticeTitle, barCenterX, barY + 66);
    }

    const noticeSubtitle = cleanText(data.noticeSubtitle);
    if (noticeSubtitle) {
      const nsSize = fitTextSize(
        ctx,
        noticeSubtitle,
        barW - 44,
        20,
        13,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${nsSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = 'rgba(232, 238, 248, 0.9)';
      ctx.fillText(noticeSubtitle, barCenterX, barY + 120);
    }

    // Scannable QR code in gold-trimmed white frame
    const shouldShowQr = data.showQr !== false;
    const qrPayload = cleanText(data.qrValue) || cleanText(data.idNumber);
    if (shouldShowQr && qrPayload) {
      const qrSize = 236;
      const qrX = 732;
      const qrY = 1314;

      drawRoundedRect(ctx, qrX - 10, qrY - 10, qrSize + 20, qrSize + 20, 18);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = createGoldGradient(ctx, qrX - 10, qrY - 10, qrX + qrSize + 10, qrY + qrSize + 10);
      ctx.stroke();

      drawScannableQrCode(
        ctx,
        qrPayload,
        qrX,
        qrY,
        qrSize,
        (sealCx, sealCy, sealR) =>
          drawSealImageOrDefault(ctx, assets.seal, sealCx, sealCy, sealR, { watermark: false, alpha: 1 }),
        { color: '#0b1428' }
      );
    }
  },

  renderStrap(ctx, data = {}, assets = {}, size = { width: 840, height: 192, strapColor: '#0d1526' }) {
    drawPremiumStrap(ctx, data, assets, {
      width: size.width || 840,
      height: size.height || 192,
      strapColor: size.strapColor || '#0d1526',
      accentColor: '#e5be4f',
      secondaryAccent: 'rgba(243, 213, 122, 0.5)',
      textColor: '#ffffff',
      subTextColor: '#f5da80',
      sealBg: '#0b1428'
    });
  }
};
