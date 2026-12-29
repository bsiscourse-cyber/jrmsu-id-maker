import { describe, expect, it } from 'vitest';
import { DEFAULT_TEMPLATE_ID, getTemplateById, TEMPLATES } from '../index.js';
import { JRMSU_CLASSIC_TEMPLATE } from '../jrmsuClassic.js';
import { JRMSU_EXECUTIVE_TEMPLATE } from '../jrmsuExecutive.js';
import { JRMSU_OBSIDIAN_TEMPLATE } from '../jrmsuObsidian.js';
import { JRMSU_PRESTIGE_TEMPLATE } from '../jrmsuPrestige.js';
import { fitTextSize, wrapLines } from '../canvasUtils.js';

const createMockCtx = () => {
  const texts = [];
  const rects = [];
  const images = [];
  const arcs = [];
  let currentFont = '40px sans-serif';

  const getFontSize = () => {
    const match = /(\d+(?:\.\d+)?)px/.exec(currentFont);
    return match ? Number(match[1]) : 24;
  };

  const gradient = { addColorStop: () => {} };

  return {
    texts,
    rects,
    images,
    arcs,
    get font() {
      return currentFont;
    },
    set font(value) {
      currentFont = value;
    },
    fillStyle: '#000',
    strokeStyle: '#000',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    globalAlpha: 1,
    shadowColor: 'transparent',
    shadowBlur: 0,
    shadowOffsetY: 0,
    save: () => {},
    restore: () => {},
    beginPath: () => {},
    closePath: () => {},
    moveTo: () => {},
    lineTo: () => {},
    quadraticCurveTo: () => {},
    bezierCurveTo: () => {},
    arc: (x, y, r) => arcs.push({ x, y, r }),
    ellipse: () => {},
    rect: () => {},
    clip: () => {},
    fill: () => {},
    stroke: () => {},
    translate: () => {},
    rotate: () => {},
    scale: () => {},
    createLinearGradient: () => gradient,
    createRadialGradient: () => gradient,
    clearRect: () => {},
    fillRect: (x, y, w, h) => rects.push({ x, y, w, h }),
    strokeRect: () => {},
    drawImage: (...args) => images.push(args),
    measureText: text => ({ width: String(text).length * getFontSize() * 0.58 }),
    fillText: (text, x, y) => texts.push({ text: String(text), x, y, font: currentFont })
  };
};

describe('Template Registry', () => {
  it('registers JRMSU Executive as default alongside Obsidian, Prestige, and Classic with safe fallback', () => {
    expect(DEFAULT_TEMPLATE_ID).toBe('jrmsu-executive');
    expect(TEMPLATES.map(t => t.id)).toEqual([
      'jrmsu-executive',
      'jrmsu-obsidian',
      'jrmsu-prestige',
      'jrmsu-classic'
    ]);
    expect(getTemplateById('jrmsu-executive')).toBe(JRMSU_EXECUTIVE_TEMPLATE);
    expect(getTemplateById('jrmsu-obsidian')).toBe(JRMSU_OBSIDIAN_TEMPLATE);
    expect(getTemplateById('jrmsu-prestige')).toBe(JRMSU_PRESTIGE_TEMPLATE);
    const tpl = getTemplateById('jrmsu-classic');
    expect(tpl).toBe(JRMSU_CLASSIC_TEMPLATE);
    expect(tpl.width).toBe(1024);
    expect(tpl.height).toBe(1440);
    expect(tpl.orientation).toBe('portrait');
    expect(getTemplateById('non-existent-id')).toBe(JRMSU_EXECUTIVE_TEMPLATE);
  });
});

describe('Canvas Typography Utilities', () => {
  it('shrinks very long student names to fit maxWidth without dropping below minSize', () => {
    const ctx = createMockCtx();
    const longName = 'ALEXANDER MAXIMILLIAN CHRISTOPHER VILLANUEVA JR.';
    const size = fitTextSize(ctx, longName, 840, 56, 26, px => `800 ${px}px "Plus Jakarta Sans", sans-serif`);
    expect(size).toBeLessThan(56);
    expect(size).toBeGreaterThanOrEqual(26);
    ctx.font = `800 ${size}px "Plus Jakarta Sans", sans-serif`;
    expect(ctx.measureText(longName).width).toBeLessThanOrEqual(840);
  });

  it('wraps long emergency addresses to at most 2 lines with ellipsis when truncated', () => {
    const ctx = createMockCtx();
    ctx.font = '500 32px "Plus Jakarta Sans", sans-serif';
    const longAddr =
      'Purok Maharlika, Barangay Poblacion North, Municipality of Tampilisan, Province of Zamboanga del Norte, Philippines 7116';
    const lines = wrapLines(ctx, longAddr, 760, 2);
    expect(lines.length).toBeLessThanOrEqual(2);
    expect(lines[lines.length - 1].endsWith('…')).toBe(true);
  });
});

describe('JRMSU Classic Canvas Renderer', () => {
  it('renders front face matching exact reference proportions with large top seal', () => {
    const ctx = createMockCtx();
    JRMSU_CLASSIC_TEMPLATE.renderFront(ctx, JRMSU_CLASSIC_TEMPLATE.defaultData, {}, { width: 1024, height: 1440 });
    const drawn = ctx.texts.map(item => item.text);

    expect(drawn).toContain('Republic of the Philippines');
    expect(drawn).toContain('JOSE RIZAL MEMORIAL STATE UNIVERSITY');
    expect(drawn).toContain('Tampilisan Campus');
    expect(drawn).toContain('The Premier University in Zamboanga del Norte');
    expect(drawn).toContain(JRMSU_CLASSIC_TEMPLATE.defaultData.idNumber);
    expect(drawn).toContain(JRMSU_CLASSIC_TEMPLATE.defaultData.fullName.toUpperCase());
    expect(drawn).toContain(JRMSU_CLASSIC_TEMPLATE.defaultData.course.toUpperCase());
    expect(drawn).toContain('MARIA RIO ABDON-NAGUIT, Ph. D.');
    expect(drawn).toContain('University President');

    // Reference front seal is large (~104px radius) and sits high across the top blue/yellow seam
    const largeTopSeal = ctx.arcs.find(arc => arc.r >= 95);
    expect(largeTopSeal).toBeDefined();
  });

  it('renders back face with emergency contact, student signature, stacked signatories, scannable QR code, and omits ENROLLED sticker', () => {
    const ctx = createMockCtx();
    JRMSU_CLASSIC_TEMPLATE.renderBack(ctx, JRMSU_CLASSIC_TEMPLATE.defaultData, {}, { width: 1024, height: 1440 });
    const drawn = ctx.texts.map(item => item.text);

    expect(drawn).toContain('In case of emergency, please contact:');
    expect(drawn).toContain(JRMSU_CLASSIC_TEMPLATE.defaultData.emergencyName);
    expect(drawn).toContain(JRMSU_CLASSIC_TEMPLATE.defaultData.emergencyPhone);
    expect(drawn).toContain("Student's Signature");
    expect(drawn).toContain('GEMARIE B. BAQUILLER, E.M.D');
    expect(drawn).toContain('Asso. Dean, Student Affairs & Services');
    expect(drawn).toContain('DANA FAYE TALAMISAN SALUNDAGUIT, Ed. D');
    expect(drawn).toContain('Campus Director');
    expect(drawn).toContain('NON-TRANSFERABLE');
    expect(drawn).toContain('VALID ONLY FOR THE SEMESTER AS INITIALED');

    const joined = drawn.join(' ').toUpperCase();
    expect(joined).not.toContain('ENROLLED');

    // Verify QR code modules were drawn in the bottom-right corner (x >= 740, y >= 1150)
    const qrModules = ctx.rects.filter(r => r.x >= 742 && r.y >= 1154 && r.w < 20 && r.h < 20);
    expect(qrModules.length).toBeGreaterThan(100);

    const deanText = ctx.texts.find(item => item.text === 'GEMARIE B. BAQUILLER, E.M.D');
    const directorText = ctx.texts.find(item => item.text === 'DANA FAYE TALAMISAN SALUNDAGUIT, Ed. D');
    expect(directorText.y).toBeGreaterThan(deanText.y + 100);
  });

  it('handles empty/cleared fields cleanly without undefined, NaN, or throwing', () => {
    const emptyData = Object.fromEntries(Object.keys(JRMSU_CLASSIC_TEMPLATE.defaultData).map(k => [k, '']));
    const frontCtx = createMockCtx();
    const backCtx = createMockCtx();

    expect(() => JRMSU_CLASSIC_TEMPLATE.renderFront(frontCtx, emptyData, {}, { width: 1024, height: 1440 })).not.toThrow();
    expect(() => JRMSU_CLASSIC_TEMPLATE.renderBack(backCtx, emptyData, {}, { width: 1024, height: 1440 })).not.toThrow();

    const allDrawn = [...frontCtx.texts, ...backCtx.texts].map(item => item.text).join(' ');
    expect(allDrawn).not.toContain('undefined');
    expect(allDrawn).not.toContain('NaN');
  });

  it('uses the official JRMSU logo by default, crisp PVC corner radius, editable back labels, and renders school lace texture', () => {
    expect(JRMSU_CLASSIC_TEMPLATE.defaultSealUrl).toBe('./jrmsu-logo.png');
    expect(JRMSU_CLASSIC_TEMPLATE.defaultLanyard.cornerRadius).toBe(0.12);
    expect(JRMSU_CLASSIC_TEMPLATE.defaultLanyard.laceMode).toBe('school');

    const backCtx = createMockCtx();
    JRMSU_CLASSIC_TEMPLATE.renderBack(
      backCtx,
      {
        ...JRMSU_CLASSIC_TEMPLATE.defaultData,
        emergencyHeader: 'Emergency Contact:',
        noticeTitle: 'OFFICIAL ID',
        noticeSubtitle: 'VALID FOR CURRENT TERM'
      },
      {},
      { width: 1024, height: 1440 }
    );
    const backTexts = backCtx.texts.map(item => item.text);
    expect(backTexts).toContain('Emergency Contact:');
    expect(backTexts).toContain('OFFICIAL ID');
    expect(backTexts).toContain('VALID FOR CURRENT TERM');

    const strapCtx = createMockCtx();
    JRMSU_CLASSIC_TEMPLATE.renderStrap(
      strapCtx,
      JRMSU_CLASSIC_TEMPLATE.defaultData,
      {},
      { width: 1152, height: 192, strapColor: '#0b3b75' }
    );
    const strapTexts = strapCtx.texts.map(item => item.text).join(' ');
    expect(strapTexts).toContain('JOSE RIZAL MEMORIAL STATE UNIVERSITY');
    expect(strapTexts).toContain('TAMPILISAN CAMPUS');
  });
});

describe('Premium JRMSU Canvas Renderers', () => {
  const premiumTemplates = [JRMSU_EXECUTIVE_TEMPLATE, JRMSU_OBSIDIAN_TEMPLATE, JRMSU_PRESTIGE_TEMPLATE];

  it.each(premiumTemplates)(
    '$name renders official logo seal, student details, back signatories, QR code, strap, and handles empty data safely',
    template => {
      expect(template.defaultSealUrl).toBe('./jrmsu-logo.png');
      expect(template.width).toBe(1024);
      expect(template.height).toBe(1440);
      expect(template.orientation).toBe('portrait');

      const frontCtx = createMockCtx();
      template.renderFront(frontCtx, template.defaultData, {}, { width: 1024, height: 1440 });
      const frontJoined = frontCtx.texts.map(item => item.text).join(' ').toUpperCase();

      expect(frontJoined).toContain('REPUBLIC OF THE PHILIPPINES');
      expect(frontJoined).toContain('JOSE RIZAL MEMORIAL');
      expect(frontJoined).toContain('STATE UNIVERSITY');
      expect(frontJoined).toContain('TAMPILISAN CAMPUS');
      expect(frontJoined).toContain(template.defaultData.idNumber.toUpperCase());
      expect(frontJoined).toContain(template.defaultData.fullName.toUpperCase());
      expect(frontJoined).toContain(template.defaultData.course.toUpperCase());
      expect(frontJoined).toContain('MARIA RIO ABDON-NAGUIT, PH. D.');
      expect(frontJoined).toContain('UNIVERSITY PRESIDENT');
      expect(frontCtx.arcs.some(arc => arc.r >= 70)).toBe(true);

      const backCtx = createMockCtx();
      template.renderBack(backCtx, template.defaultData, {}, { width: 1024, height: 1440 });
      const backTexts = backCtx.texts.map(item => item.text);
      expect(backTexts).toContain('In case of emergency, please contact:');
      expect(backTexts).toContain(template.defaultData.emergencyName);
      expect(backTexts).toContain(template.defaultData.emergencyPhone);
      expect(backTexts).toContain("Student's Signature");
      expect(backTexts).toContain('GEMARIE B. BAQUILLER, E.M.D');
      expect(backTexts).toContain('DANA FAYE TALAMISAN SALUNDAGUIT, Ed. D');
      expect(backTexts).toContain('NON-TRANSFERABLE');
      expect(backTexts.join(' ').toUpperCase()).not.toContain('ENROLLED');

      const qrModules = backCtx.rects.filter(r => r.x >= 720 && r.y >= 1140 && r.w < 20 && r.h < 20);
      expect(qrModules.length).toBeGreaterThan(100);

      const strapCtx = createMockCtx();
      template.renderStrap(strapCtx, template.defaultData, {}, { width: 840, height: 192 });
      const strapJoined = strapCtx.texts.map(item => item.text).join(' ');
      expect(strapJoined).toContain('JOSE RIZAL MEMORIAL STATE UNIVERSITY');
      expect(strapJoined).toContain('TAMPILISAN CAMPUS');

      const emptyData = Object.fromEntries(Object.keys(template.defaultData).map(k => [k, '']));
      const emptyFront = createMockCtx();
      const emptyBack = createMockCtx();
      expect(() => template.renderFront(emptyFront, emptyData, {}, { width: 1024, height: 1440 })).not.toThrow();
      expect(() => template.renderBack(emptyBack, emptyData, {}, { width: 1024, height: 1440 })).not.toThrow();
      const emptyJoined = [...emptyFront.texts, ...emptyBack.texts].map(item => item.text).join(' ');
      expect(emptyJoined).not.toContain('undefined');
      expect(emptyJoined).not.toContain('NaN');
    }
  );
});
