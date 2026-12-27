import { useCallback, useMemo, useState } from 'react';
import Lanyard from './components/Lanyard/Lanyard.jsx';
import EditorPanel from './components/EditorPanel.jsx';
import DeviceCounter from './components/DeviceCounter.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import StageControls from './components/StageControls.jsx';
import TiltedDock from './components/ui/TiltedDock.jsx';
import { DEFAULT_TEMPLATE_ID, getTemplateById, TEMPLATES } from './templates/index.js';
import { useCardTextures } from './hooks/useCardTextures.js';
import './App.css';

const slugify = value =>
  String(value || 'student-id')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'student-id';

const buildInitialDataMap = () =>
  Object.fromEntries(TEMPLATES.map(tpl => [tpl.id, { ...tpl.defaultData }]));

const App = () => {
  const [templateId, setTemplateId] = useState(DEFAULT_TEMPLATE_ID);
  const template = useMemo(() => getTemplateById(templateId), [templateId]);

  const [dataByTemplate, setDataByTemplate] = useState(buildInitialDataMap);
  const data = dataByTemplate[template.id] || template.defaultData;

  const [assets, setAssets] = useState({});
  const [lanyardStyle, setLanyardStyle] = useState(() => ({ ...template.defaultLanyard }));
  const [side, setSide] = useState('front');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const { frontUrl, backUrl, strapUrl, downloadFace } = useCardTextures(template, data, assets, lanyardStyle);

  const dockItems = useMemo(
    () =>
      TEMPLATES.map(tpl => ({
        id: tpl.id,
        label: tpl.roleLabel || tpl.name,
        iconKey: tpl.iconKey || 'student'
      })),
    []
  );

  const handleTemplateChange = useCallback(nextId => {
    setTemplateId(nextId);
  }, []);

  const handleDataChange = useCallback(
    (field, value) => {
      setDataByTemplate(prev => ({
        ...prev,
        [template.id]: {
          ...(prev[template.id] || template.defaultData),
          [field]: value
        }
      }));
    },
    [template]
  );

  const handleAssetChange = useCallback((key, value) => {
    setAssets(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleSignatureAdjust = useCallback(
    (key, adjustment) => {
      setDataByTemplate(prev => {
        const current = prev[template.id] || template.defaultData;
        return {
          ...prev,
          [template.id]: {
            ...current,
            signatureAdjustments: {
              ...(current.signatureAdjustments || {}),
              [key]: adjustment
            }
          }
        };
      });
    },
    [template]
  );

  const handleLanyardChange = useCallback((key, value) => {
    setLanyardStyle(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleReset = useCallback(() => {
    setDataByTemplate(prev => ({
      ...prev,
      [template.id]: { ...template.defaultData }
    }));
    setAssets({});
    setLanyardStyle({ ...template.defaultLanyard });
    setSide('front');
  }, [template]);

  const handleDownload = useCallback(
    face => {
      const base = slugify(data.idNumber || data.fullName);
      downloadFace(face, `${base}-${face}.png`);
    },
    [data.idNumber, data.fullName, downloadFace]
  );

  const handleWebGLError = useCallback(() => {
    setWebglUnavailable(true);
  }, []);

  const activePreviewUrl = side === 'back' ? backUrl : frontUrl;

  return (
    <div className="studio-shell">
      <EditorPanel
        template={template}
        templateName={template.name}
        templates={TEMPLATES}
        activeTemplateId={template.id}
        side={side}
        data={data}
        assets={assets}
        onTemplateChange={handleTemplateChange}
        onSideChange={setSide}
        onDataChange={handleDataChange}
        onAssetChange={handleAssetChange}
        onSignatureAdjust={handleSignatureAdjust}
        onOpenSettings={() => setSettingsOpen(true)}
        onReset={handleReset}
        onDownload={handleDownload}
      />

      <main className="studio-stage" aria-label="3D ID card preview">
        <div className="stage-grid-bg" aria-hidden="true" />
        <StageControls
          side={side}
          onSideChange={setSide}
          roleLabel={template.categoryLabel || template.roleLabel || template.name}
        />
        <DeviceCounter />
        {webglUnavailable ? (
          <div className="stage-fallback">
            {activePreviewUrl && (
              <img
                src={activePreviewUrl}
                alt={`Student ID ${side} preview`}
                className="stage-fallback-card"
              />
            )}
          </div>
        ) : (
          <Lanyard
            className="stage-lanyard"
            frontImage={frontUrl || undefined}
            backImage={backUrl || undefined}
            orientation={template.orientation}
            finish={lanyardStyle.finish}
            metal={lanyardStyle.metal}
            strapColor={lanyardStyle.strapColor}
            strapImage={strapUrl || undefined}
            cornerRadius={lanyardStyle.cornerRadius ?? 0.12}
            size={0.6}
            strapLength={0.35}
            side={side}
            onSideChange={setSide}
            onWebGLError={handleWebGLError}
          />
        )}

        <TiltedDock items={dockItems} activeId={template.id} onSelect={handleTemplateChange} />
      </main>

      <SettingsModal
        open={settingsOpen}
        template={template}
        data={data}
        assets={assets}
        lanyardStyle={lanyardStyle}
        onDataChange={handleDataChange}
        onAssetChange={handleAssetChange}
        onSignatureAdjust={handleSignatureAdjust}
        onLanyardChange={handleLanyardChange}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
};

export default App;
