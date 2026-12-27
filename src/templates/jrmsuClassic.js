import {
  drawCoverImage,
  drawDefaultSeal,
  drawDefaultSignature,
  drawPhotoPlaceholder,
  drawRoundedRect,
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

export const JRMSU_CLASSIC_TEMPLATE = {
  id: 'jrmsu-classic',
  name: 'JRMSU Classic',
  orientation: 'portrait',
  width: 1024,
  height: 1440,
  defaultSealUrl: './jrmsu-logo.png',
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
    noticeSubtitle: 'VALID ONLY FOR THE SEMESTER AS INITIALED'
  },

  renderFront(ctx, data = {}, assets = {}, size = { width: 1024, height: 1440 }) {
    const { width, height } = size;
    const cx = width / 2;

    // 1. Top royal-blue header band (0..248), lanyard slot sits cleanly at y = 60..110
    const topBlue = ctx.createLinearGradient(0, 0, 0, 248);
    topBlue.addColorStop(0, '#107ce8');
    topBlue.addColorStop(1, '#0754b0');
    ctx.fillStyle = topBlue;
    ctx.fillRect(0, 0, width, 248);

    const topGlow = ctx.createRadialGradient(cx, 186, 12, cx, 186, 320);
    topGlow.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
    topGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, width, 248);

    // 2. White divider stripe above gold banner
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 248, width, 12);

    // 3. University gold banner (260..484)
    const bannerGold = ctx.createLinearGradient(0, 260, 0, 484);
    bannerGold.addColorStop(0, '#fae054');
    bannerGold.addColorStop(0.55, '#f4ca26');
    bannerGold.addColorStop(1, '#e8b614');
    ctx.fillStyle = bannerGold;
    ctx.fillRect(0, 260, width, 224);

    // Circular official university seal cleanly below beveled lanyard slot (slot bottom = 110.1px; rim top = 119px)
    ctx.save();
    ctx.shadowColor = 'rgba(0, 22, 64, 0.28)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.arc(cx, 186, 67, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
    drawSealImageOrDefault(ctx, assets.seal, cx, 186, 64, { watermark: false, alpha: 1 });

    // Gold banner typography
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const republic = cleanText(data.republic);
    if (republic) {
      const rSize = fitTextSize(ctx, republic, 900, 31, 20, px => `400 ${px}px "Libre Baskerville", Georgia, serif`);
      ctx.font = `400 ${rSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#25210e';
      ctx.fillText(republic, cx, 300);
    }

    const university = cleanText(data.university);
    if (university) {
      const uSize = fitTextSize(
        ctx,
        university,
        936,
        39,
        22,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${uSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#1d1a0b';
      ctx.fillText(university, cx, 350);
    }

    const campus = cleanText(data.campus);
    if (campus) {
      const cSize = fitTextSize(ctx, campus, 880, 32, 20, px => `700 ${px}px "Libre Baskerville", Georgia, serif`);
      ctx.font = `700 ${cSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#2b2610';
      ctx.fillText(campus, cx, 398);
    }

    const motto = cleanText(data.motto);
    if (motto) {
      const mSize = fitTextSize(ctx, motto, 910, 36, 20, px => `400 ${px}px "UnifrakturMaguntia", Georgia, serif`);
      ctx.font = `400 ${mSize}px "UnifrakturMaguntia", Georgia, serif`;
      ctx.fillStyle = '#c22d29';
      ctx.fillText(motto, cx, 449);
    }

    // 4. White divider stripe below gold banner
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 484, width, 12);

    // 5. Royal blue main body (496..1178)
    const bodyBlue = ctx.createLinearGradient(0, 496, 0, 1178);
    bodyBlue.addColorStop(0, '#0f79e4');
    bodyBlue.addColorStop(0.5, '#0963c8');
    bodyBlue.addColorStop(1, '#064da8');
    ctx.fillStyle = bodyBlue;
    ctx.fillRect(0, 496, width, 682);

    // Repeating circular seal watermark grid clipped to blue body
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 496, width, 682);
    ctx.clip();
    const stepX = 144;
    const stepY = 144;
    for (let row = 0; row < 6; row++) {
      for (let col = -1; col < 9; col++) {
        const wx = col * stepX + (row % 2 === 0 ? 52 : 124);
        const wy = 556 + row * stepY;
        drawSealImageOrDefault(ctx, assets.seal, wx, wy, 48, { watermark: true, alpha: 0.08 });
      }
    }
    const bodySpotlight = ctx.createRadialGradient(cx, 770, 40, cx, 770, 520);
    bodySpotlight.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
    bodySpotlight.addColorStop(1, 'rgba(0, 20, 60, 0.1)');
    ctx.fillStyle = bodySpotlight;
    ctx.fillRect(0, 496, width, 682);
    ctx.restore();

    // Centered white-framed portrait photo box
    const matW = 456;
    const matH = 476;
    const matX = Math.round((width - matW) / 2);
    const matY = 528;
    const pad = 20;

    ctx.save();
    ctx.shadowColor = 'rgba(2, 22, 64, 0.28)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    drawRoundedRect(ctx, matX, matY, matW, matH, 8);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    if (assets.photo && assets.photo.width && assets.photo.height) {
      drawCoverImage(ctx, assets.photo, matX + pad, matY + pad, matW - pad * 2, matH - pad * 2, 0.25);
    } else {
      drawPhotoPlaceholder(ctx, matX + pad, matY + pad, matW - pad * 2, matH - pad * 2);
    }

    ctx.strokeStyle = 'rgba(7, 58, 128, 0.12)';
    ctx.lineWidth = 2;
    ctx.strokeRect(matX + pad, matY + pad, matW - pad * 2, matH - pad * 2);

    // Student details (bold crisp white, values only)
    ctx.save();
    ctx.shadowColor = 'rgba(0, 24, 68, 0.34)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;

    const idNumber = cleanText(data.idNumber);
    if (idNumber) {
      const idSize = fitTextSize(
        ctx,
        idNumber,
        880,
        38,
        22,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${idSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#f0f6ff';
      ctx.fillText(idNumber, cx, 1046);
    }

    const fullName = cleanText(data.fullName).toUpperCase();
    if (fullName) {
      const nameSize = fitTextSize(
        ctx,
        fullName,
        900,
        50,
        24,
        px => `800 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `800 ${nameSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(fullName, cx, 1098);
    }

    const course = cleanText(data.course).toUpperCase();
    if (course) {
      const courseSize = fitTextSize(
        ctx,
        course,
        860,
        36,
        22,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${courseSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#f5f9ff';
      ctx.fillText(course, cx, 1146);
    }
    ctx.restore();

    // 6. Double white stripe accent above bottom footer (1178..1206)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 1178, width, 10);
    ctx.fillStyle = '#0752ab';
    ctx.fillRect(0, 1188, width, 8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 1196, width, 10);

    // 7. Bottom university gold footer (1206..1440)
    const footerGold = ctx.createLinearGradient(0, 1206, 0, height);
    footerGold.addColorStop(0, '#fae054');
    footerGold.addColorStop(0.6, '#f3c722');
    footerGold.addColorStop(1, '#e6b212');
    ctx.fillStyle = footerGold;
    ctx.fillRect(0, 1206, width, height - 1206);

    // President signature overlapping neatly near top of footer
    if (assets.presidentSignature && assets.presidentSignature.width && assets.presidentSignature.height) {
      drawTransformedSignature(
        ctx,
        assets.presidentSignature,
        cx,
        1264,
        480,
        136,
        data.signatureAdjustments?.presidentSignature
      );
    } else if (cleanText(data.presidentName)) {
      drawDefaultSignature(ctx, cx, 1264, 440, 112, 0);
    }

    const presidentName = cleanText(data.presidentName);
    if (presidentName) {
      const pSize = fitTextSize(
        ctx,
        presidentName,
        920,
        36,
        20,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${pSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#1f1c0d';
      ctx.fillText(presidentName, cx, 1344);
    }

    const presidentTitle = cleanText(data.presidentTitle);
    if (presidentTitle) {
      const ptSize = fitTextSize(
        ctx,
        presidentTitle,
        880,
        30,
        18,
        px => `400 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `400 ${ptSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#2d2815';
      ctx.fillText(presidentTitle, cx, 1392);
    }
  },

  renderBack(ctx, data = {}, assets = {}, size = { width: 1024, height: 1440 }) {
    const { width, height } = size;
    const cx = width / 2;

    // 1. Clean warm-white back card surface
    const paper = ctx.createLinearGradient(0, 0, 0, height);
    paper.addColorStop(0, '#fdfdfb');
    paper.addColorStop(1, '#f7f7f4');
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, width, height);

    // Faint centered official university seal watermark
    drawSealImageOrDefault(ctx, assets.seal, cx, 780, 320, { watermark: true, alpha: 0.065 });

    // 2. Top crimson rounded pill (y = 128..198, clearing top lanyard slot 60..110)
    const pillW = 668;
    const pillH = 70;
    const pillX = (width - pillW) / 2;
    const pillY = 128;
    const crimson = ctx.createLinearGradient(0, pillY, 0, pillY + pillH);
    crimson.addColorStop(0, '#d53a41');
    crimson.addColorStop(1, '#bc2a31');
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 14);
    ctx.fillStyle = crimson;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const emergencyHeader = cleanText(data.emergencyHeader);
    if (emergencyHeader) {
      const ehSize = fitTextSize(
        ctx,
        emergencyHeader,
        620,
        30,
        19,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${ehSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(emergencyHeader, cx, pillY + pillH / 2 + 1);
    }

    // 3. Centered emergency contact details (values only)
    const emergencyName = cleanText(data.emergencyName);
    const emergencyAddress = cleanText(data.emergencyAddress);
    const emergencyPhone = cleanText(data.emergencyPhone);

    let cursorY = 246;
    if (emergencyName) {
      const nSize = fitTextSize(
        ctx,
        emergencyName,
        840,
        32,
        20,
        px => `700 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `700 ${nSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#1f1f1d';
      ctx.fillText(emergencyName, cx, cursorY);
      cursorY += 44;
    }

    if (emergencyAddress) {
      ctx.font = '500 28px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.fillStyle = '#333330';
      const addressLines = wrapLines(ctx, emergencyAddress, 820, 2);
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
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${pSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = '#242422';
      ctx.fillText(emergencyPhone, cx, cursorY + 4);
    }

    // 4. Clean open space (y = 375..555) intentionally omitting physical ENROLLED sticker

    // 5. Student's Signature section
    const sigLineY = 668;
    if (assets.studentSignature && assets.studentSignature.width && assets.studentSignature.height) {
      drawTransformedSignature(
        ctx,
        assets.studentSignature,
        cx,
        sigLineY - 46,
        560,
        156,
        data.signatureAdjustments?.studentSignature
      );
    }
    ctx.strokeStyle = '#3c3c39';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(176, sigLineY);
    ctx.lineTo(width - 176, sigLineY);
    ctx.stroke();

    const sigLabel = cleanText(data.studentSignatureLabel);
    if (sigLabel) {
      ctx.font = '400 30px "Libre Baskerville", Georgia, serif';
      ctx.fillStyle = '#2f2f2c';
      ctx.fillText(sigLabel, cx, sigLineY + 40);
    }

    // 6. Stacked school signatories
    const drawSignatory = (name, title, sigImage, sigAdjust, baseY, variant) => {
      const cleanName = cleanText(name);
      const cleanTitle = cleanText(title);
      if (sigImage && sigImage.width && sigImage.height) {
        drawTransformedSignature(ctx, sigImage, cx, baseY - 52, 430, 136, sigAdjust);
      } else if (cleanName) {
        drawDefaultSignature(ctx, cx, baseY - 52, 310, 96, variant);
      }

      if (cleanName) {
        const sSize = fitTextSize(
          ctx,
          cleanName,
          890,
          31,
          20,
          px => `700 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `700 ${sSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#1d1d1b';
        ctx.fillText(cleanName, cx, baseY + 12);
      }

      if (cleanTitle) {
        const tSize = fitTextSize(
          ctx,
          cleanTitle,
          870,
          27,
          18,
          px => `italic 400 ${px}px "Libre Baskerville", Georgia, serif`
        );
        ctx.font = `italic 400 ${tSize}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = '#3a3a36';
        ctx.fillText(cleanTitle, cx, baseY + 54);
      }
    };

    drawSignatory(
      data.officialOneName,
      data.officialOneTitle,
      assets.officialOneSignature,
      data.signatureAdjustments?.officialOneSignature,
      876,
      1
    );
    drawSignatory(
      data.officialTwoName,
      data.officialTwoTitle,
      assets.officialTwoSignature,
      data.signatureAdjustments?.officialTwoSignature,
      1068,
      2
    );

    // 7. Bottom crimson NON-TRANSFERABLE notice bar (omitting QR code sticker)
    const barX = 56;
    const barY = 1246;
    const barW = width - 112;
    const barH = 136;
    const barGrad = ctx.createLinearGradient(0, barY, 0, barY + barH);
    barGrad.addColorStop(0, '#d53a41');
    barGrad.addColorStop(1, '#b92930');
    drawRoundedRect(ctx, barX, barY, barW, barH, 16);
    ctx.fillStyle = barGrad;
    ctx.fill();

    const noticeTitle = cleanText(data.noticeTitle);
    if (noticeTitle) {
      const ntSize = fitTextSize(
        ctx,
        noticeTitle,
        barW - 60,
        44,
        24,
        px => `700 ${px}px "Libre Baskerville", Georgia, serif`
      );
      ctx.font = `700 ${ntSize}px "Libre Baskerville", Georgia, serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(noticeTitle, cx, barY + 54);
    }

    const noticeSubtitle = cleanText(data.noticeSubtitle);
    if (noticeSubtitle) {
      const nsSize = fitTextSize(
        ctx,
        noticeSubtitle,
        barW - 60,
        22,
        14,
        px => `600 ${px}px "Plus Jakarta Sans", Inter, sans-serif`
      );
      ctx.font = `600 ${nsSize}px "Plus Jakarta Sans", Inter, sans-serif`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.fillText(noticeSubtitle, cx, barY + 102);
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
