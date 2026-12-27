import { JRMSU_CLASSIC_TEMPLATE } from './jrmsuClassic.js';

export const TEMPLATES = [JRMSU_CLASSIC_TEMPLATE];

export const DEFAULT_TEMPLATE_ID = JRMSU_CLASSIC_TEMPLATE.id;

export const getTemplateById = id => TEMPLATES.find(template => template.id === id) || JRMSU_CLASSIC_TEMPLATE;
