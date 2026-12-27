import { useCallback, useMemo, useState } from 'react';
import Lanyard from './components/Lanyard/Lanyard.jsx';
import EditorPanel from './components/EditorPanel.jsx';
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

  const [data, setData] = useState(() => ({ ...template.defaultData }));
  const [assets, setAssets] = useState({});
  const [lanyardStyle, setLanyardStyle] = useState(() => ({ ...template.defaultLanyard }));
  const [side, setSide] = useState('front');
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const { frontUrl, backUrl, downloadFace } = useCardTextures(template, data, assets);

  const handleDataChange = useCallback((field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleAssetChange = useCallback((key, value) => {
    setAssets(prev => ({ ...prev, [key]: value }));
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
        side={side}
        data={data}
        assets={assets}
        lanyardStyle={lanyardStyle}
        onSideChange={setSide}
        onDataChange={handleDataChange}
        onAssetChange={handleAssetChange}
        onLanyardChange={handleLanyardChange}
        onReset={handleReset}
        onDownload={handleDownload}
      />

      <main className="studio-stage" aria-label="3D ID card preview">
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
            strapImage={assets.strapImage || undefined}
            cornerRadius={0.28}
            size={0.62}
            strapLength={0.44}
            side={side}
            onSideChange={setSide}
            onWebGLError={handleWebGLError}
          />
        )}

        <StageControls side={side} onSideChange={setSide} />
      </main>
    </div>
  );
};

export default App;
