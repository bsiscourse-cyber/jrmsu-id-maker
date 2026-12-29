/*!
 * JRMSU ID Maker
 * Made by: Roldan Turtor
 * Copyright (c) 2026 Roldan Turtor. All rights reserved.
 *
 * Unauthorized copying, reproduction, modification, or redistribution
 * of this source code without permission from Roldan Turtor is prohibited.
 */

import { useCallback, useMemo, useState } from 'react';
import Lanyard from './components/Lanyard/Lanyard.jsx';
import EditorPanel from './components/EditorPanel.jsx';
import DeviceCounter from './components/DeviceCounter.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import StageControls from './components/StageControls.jsx';
import PasscodeGate from './components/PasscodeGate.jsx';
import { DEFAULT_TEMPLATE_ID, getTemplateById, TEMPLATES } from './templates/index.js';
import { useCardTextures } from './hooks/useCardTextures.js';
import { buildZipFilename } from './utils/zip.js';
import { isSessionUnlocked, persistSessionUnlocked } from './utils/passcode.js';
import './App.css';

const slugify = value =>
  String(value || 'student-id')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'student-id';

const App = () => {
  const [templateId, setTemplateId] = useState(DEFAULT_TEMPLATE_ID);
  const template = useMemo(() => getTemplateById(templateId), [templateId]);

  const [data, setData] = useState(() => ({ ...template.defaultData }));
  const [assets, setAssets] = useState({});
  const [lanyardStyle, setLanyardStyle] = useState(() => ({ ...template.defaultLanyard }));
  const [side, setSide] = useState('front');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsUnlocked, setSettingsUnlocked] = useState(() => isSessionUnlocked());
  const [passcodePromptOpen, setPasscodePromptOpen] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const { frontUrl, backUrl, strapUrl, downloadFace, downloadZip } = useCardTextures(
    template,
    data,
    assets,
    lanyardStyle
  );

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

  const handleTemplateChange = useCallback(nextId => {
    const nextTemplate = getTemplateById(nextId);
    setTemplateId(nextTemplate.id);
    setLanyardStyle(prev => ({
      ...nextTemplate.defaultLanyard,
      laceMode: prev.laceMode === 'custom' ? 'custom' : nextTemplate.defaultLanyard.laceMode
    }));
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

  const handleDownloadZip = useCallback(() => {
    const zipFilename = buildZipFilename(data.fullName, data.course);
    downloadZip(zipFilename);
  }, [data.fullName, data.course, downloadZip]);

  const handleWebGLError = useCallback(() => {
    setWebglUnavailable(true);
  }, []);

  const handleOpenSettings = useCallback(() => {
    if (settingsUnlocked) {
      setSettingsOpen(true);
    } else {
      setPasscodePromptOpen(true);
    }
  }, [settingsUnlocked]);

  const handleSettingsUnlock = useCallback(() => {
    persistSessionUnlocked();
    setSettingsUnlocked(true);
    setPasscodePromptOpen(false);
    setSettingsOpen(true);
  }, []);

  const activePreviewUrl = side === 'back' ? backUrl : frontUrl;

  return (
    <div className="studio-shell">
      <EditorPanel
        templateId={template.id}
        templateName={template.name}
        templates={TEMPLATES}
        side={side}
        data={data}
        assets={assets}
        onTemplateChange={handleTemplateChange}
        onSideChange={setSide}
        onDataChange={handleDataChange}
        onAssetChange={handleAssetChange}
        onSignatureAdjust={handleSignatureAdjust}
        onOpenSettings={handleOpenSettings}
        onReset={handleReset}
        onDownload={handleDownload}
        onDownloadZip={handleDownloadZip}
      />

      <main className="studio-stage" aria-label="3D ID card preview">
        <div className="stage-grid-bg" aria-hidden="true" />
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

        <StageControls side={side} onSideChange={setSide} />
      </main>

      <PasscodeGate
        open={passcodePromptOpen}
        onUnlock={handleSettingsUnlock}
        onClose={() => setPasscodePromptOpen(false)}
      />

      {settingsUnlocked && (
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
      )}
    </div>
  );
};

export default App;
