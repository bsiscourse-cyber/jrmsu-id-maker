import { JRMSU_CLASSIC_TEMPLATE } from './jrmsuClassic.js';
import { JRMSU_EXECUTIVE_TEMPLATE } from './jrmsuExecutive.js';
import { JRMSU_OBSIDIAN_TEMPLATE } from './jrmsuObsidian.js';
import { JRMSU_PRESTIGE_TEMPLATE } from './jrmsuPrestige.js';

export const TEMPLATES = [
  JRMSU_EXECUTIVE_TEMPLATE,
  JRMSU_OBSIDIAN_TEMPLATE,
  JRMSU_PRESTIGE_TEMPLATE,
  JRMSU_CLASSIC_TEMPLATE
];

export const DEFAULT_TEMPLATE_ID = JRMSU_EXECUTIVE_TEMPLATE.id;

export const getTemplateById = id => TEMPLATES.find(template => template.id === id) || JRMSU_EXECUTIVE_TEMPLATE;
