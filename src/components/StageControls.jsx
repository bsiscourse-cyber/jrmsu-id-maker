import './StageControls.css';

const StageControls = ({ side, onSideChange }) => {
  return (
    <div className="stage-controls">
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
      <p className="stage-hint">Drag to swing · Click card to flip</p>
    </div>
  );
};

export default StageControls;
