import { useCallback, useMemo, useState } from 'react';
import Lanyard from './components/Lanyard/Lanyard.jsx';
import LanyardBadge from './components/ui/LanyardBadge.jsx';
import EditorPanel from './components/EditorPanel.jsx';
import DeviceCounter from './components/DeviceCounter.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import StageControls from './components/StageControls.jsx';
import { DEFAULT_TEMPLATE_ID, getTemplateById } from './templates/index.js';
import { useCardTextures } from './hooks/useCardTextures.js';
import './App.css';

const slugify = value =>
  String(value || 'student-id')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'student-id';

const App = () => {
  const [templateId] = useState(DEFAULT_TEMPLATE_ID);
  const template = useMemo(() => getTemplateById(templateId), [templateId]);

  const [idType, setIdType] = useState('lanyard-3d');
  const [data, setData] = useState(() => ({ ...template.defaultData }));
  const [assets, setAssets] = useState({});
  const [lanyardStyle, setLanyardStyle] = useState(() => ({ ...template.defaultLanyard }));
  const [side, setSide] = useState('front');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const { frontUrl, backUrl, strapUrl, downloadFace } = useCardTextures(template, data, assets, lanyardStyle);

  const handleDataChange = useCallback((field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleAssetChange = useCallback((key, value) => {
    setAssets(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleSignatureAdjust = useCallback((key, adjustment) => {
    setData(prev => ({
      ...prev,
      signatureAdjustments: {
        ...(prev.signatureAdjustments || {}),
        [key]: adjustment
      }
    }));
  }, []);

  const handleLanyardChange = useCallback((key, value) => {
    setLanyardStyle(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleReset = useCallback(() => {
    setData({ ...template.defaultData });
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
        templateName={template.name}
        idType={idType}
        side={side}
        data={data}
        assets={assets}
        onIdTypeChange={setIdType}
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
        <DeviceCounter />

        {idType === 'lanyard-badge' ? (
          <LanyardBadge
            className="stage-lanyard"
            front={
              frontUrl ? (
                <img src={frontUrl} alt="Student ID front preview" className="lanyard-badge-face-img" />
              ) : undefined
            }
            back={
              backUrl ? (
                <img src={backUrl} alt="Student ID back preview" className="lanyard-badge-face-img" />
              ) : undefined
            }
            strapColor={lanyardStyle.strapColor}
            strapImage={strapUrl || undefined}
            inkColor="#f4ca26"
            strapText={data.university || 'Jose Rizal Memorial State University'}
            strapLabel={(data.campus || 'Tampilisan Campus').toUpperCase()}
            metal={lanyardStyle.metal}
            cornerRadius={lanyardStyle.cornerRadius ?? 0.12}
            aspectRatio={(template.height || 1440) / (template.width || 1024)}
            cardWidth={256}
            height="100%"
            flipButton={false}
            side={side}
            onSideChange={setSide}
          />
        ) : webglUnavailable ? (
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

        <StageControls
          side={side}
          onSideChange={setSide}
          idType={idType}
          onIdTypeChange={setIdType}
        />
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
