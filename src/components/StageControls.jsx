import { Layers, Sparkles } from 'lucide-react';
import './StageControls.css';

const StageControls = ({ side, onSideChange, idType = 'lanyard-3d', onIdTypeChange }) => {
  return (
    <div className="stage-controls">
      <div className="stage-controls-row">
        {onIdTypeChange && (
          <div className="side-switch" role="group" aria-label="Switch ID display style">
            <button
              type="button"
              aria-pressed={idType === 'lanyard-3d'}
              className={`side-switch-btn ${idType === 'lanyard-3d' ? 'is-active' : ''}`}
              onClick={() => onIdTypeChange('lanyard-3d')}
            >
              <Layers size={12} strokeWidth={2} aria-hidden="true" />
              <span>3D Lanyard</span>
            </button>
            <button
              type="button"
              aria-pressed={idType === 'lanyard-badge'}
              className={`side-switch-btn ${idType === 'lanyard-badge' ? 'is-active' : ''}`}
              onClick={() => onIdTypeChange('lanyard-badge')}
            >
              <Sparkles size={12} strokeWidth={2} aria-hidden="true" />
              <span>Lanyard Badge</span>
            </button>
          </div>
        )}

        <div className="side-switch" role="group" aria-label="Switch ID card side">
          <button
            type="button"
            aria-pressed={side === 'front'}
            className={`side-switch-btn ${side === 'front' ? 'is-active' : ''}`}
            onClick={() => onSideChange('front')}
          >
            Front
          </button>
          <button
            type="button"
            aria-pressed={side === 'back'}
            className={`side-switch-btn ${side === 'back' ? 'is-active' : ''}`}
            onClick={() => onSideChange('back')}
          >
            Back
          </button>
        </div>
      </div>
      <p className="stage-hint">Drag to swing · Click card to flip</p>
    </div>
  );
};

export default StageControls;
