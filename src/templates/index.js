import { JRMSU_CLASSIC_TEMPLATE } from './jrmsuClassic.js';

const createJrmsuRoleTemplate = ({
  id,
  name,
  roleLabel,
  categoryLabel,
  iconKey,
  fieldLabels,
  placeholders,
  dataOverrides
}) => ({
  ...JRMSU_CLASSIC_TEMPLATE,
  id,
  name,
  roleLabel,
  categoryLabel,
  iconKey,
  fieldLabels: {
    ...JRMSU_CLASSIC_TEMPLATE.fieldLabels,
    ...fieldLabels
  },
  placeholders: {
    ...JRMSU_CLASSIC_TEMPLATE.placeholders,
    ...placeholders
  },
  defaultLanyard: { ...JRMSU_CLASSIC_TEMPLATE.defaultLanyard },
  defaultData: {
    ...JRMSU_CLASSIC_TEMPLATE.defaultData,
    ...dataOverrides
  },
  renderFront: JRMSU_CLASSIC_TEMPLATE.renderFront,
  renderBack: JRMSU_CLASSIC_TEMPLATE.renderBack,
  renderStrap: JRMSU_CLASSIC_TEMPLATE.renderStrap
});

export const JRMSU_FACULTY_TEMPLATE = createJrmsuRoleTemplate({
  id: 'jrmsu-faculty',
  name: 'JRMSU Faculty',
  roleLabel: 'Faculty',
  categoryLabel: 'Faculty ID',
  iconKey: 'faculty',
  fieldLabels: {
    photo: 'Faculty Photo',
    photoUploadAria: 'Upload faculty photo',
    idNumber: 'Employee ID',
    fullName: 'Full Name',
    course: 'College / Rank',
    signature: 'Faculty Signature'
  },
  placeholders: {
    idNumber: 'FAC-23-0142',
    fullName: 'ELENA M. SANTOS',
    course: 'FACULTY · CCS'
  },
  dataOverrides: {
    idNumber: 'FAC-23-0142',
    fullName: 'ELENA M. SANTOS',
    course: 'FACULTY · CCS',
    studentSignatureLabel: "Faculty's Signature",
    noticeSubtitle: 'VALID WHILE EMPLOYED AT JRMSU'
  }
});

export const JRMSU_STAFF_TEMPLATE = createJrmsuRoleTemplate({
  id: 'jrmsu-staff',
  name: 'JRMSU Staff',
  roleLabel: 'Staff',
  categoryLabel: 'Staff ID',
  iconKey: 'staff',
  fieldLabels: {
    photo: 'Staff Photo',
    photoUploadAria: 'Upload staff photo',
    idNumber: 'Employee ID',
    fullName: 'Full Name',
    course: 'Office / Department',
    signature: 'Staff Signature'
  },
  placeholders: {
    idNumber: 'STF-23-0088',
    fullName: 'CARLO D. REYES',
    course: 'REGISTRAR OFFICE'
  },
  dataOverrides: {
    idNumber: 'STF-23-0088',
    fullName: 'CARLO D. REYES',
    course: 'ADMIN STAFF · REGISTRAR',
    studentSignatureLabel: "Employee's Signature",
    noticeSubtitle: 'VALID WHILE EMPLOYED AT JRMSU'
  }
});

export const JRMSU_VISITOR_TEMPLATE = createJrmsuRoleTemplate({
  id: 'jrmsu-visitor',
  name: 'JRMSU Visitor',
  roleLabel: 'Visitor',
  categoryLabel: 'Visitor Pass',
  iconKey: 'visitor',
  fieldLabels: {
    photo: 'Visitor Photo',
    photoUploadAria: 'Upload visitor photo',
    idNumber: 'Pass Number',
    fullName: 'Visitor Name',
    course: 'Purpose / Office Visited',
    signature: 'Visitor Signature'
  },
  placeholders: {
    idNumber: 'VIS-2026-004',
    fullName: 'ANA L. MENDOZA',
    course: 'VISITOR · ADMIN OFFICE'
  },
  dataOverrides: {
    idNumber: 'VIS-2026-004',
    fullName: 'ANA L. MENDOZA',
    course: 'VISITOR · ADMIN OFFICE',
    studentSignatureLabel: "Visitor's Signature",
    noticeTitle: 'VISITOR PASS',
    noticeSubtitle: 'SURRENDER AT CAMPUS GATE UPON EXIT'
  }
});

export const TEMPLATES = [
  JRMSU_CLASSIC_TEMPLATE,
  JRMSU_FACULTY_TEMPLATE,
  JRMSU_STAFF_TEMPLATE,
  JRMSU_VISITOR_TEMPLATE
];

export const DEFAULT_TEMPLATE_ID = JRMSU_CLASSIC_TEMPLATE.id;

export const getTemplateById = id => TEMPLATES.find(template => template.id === id) || JRMSU_CLASSIC_TEMPLATE;
