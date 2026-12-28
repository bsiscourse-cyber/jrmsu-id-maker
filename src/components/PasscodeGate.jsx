/*!
 * JRMSU ID Maker
 * Made by: Roldan Turtor
 * Copyright (c) 2026 Roldan Turtor. All rights reserved.
 *
 * Unauthorized copying, reproduction, modification, or redistribution
 * of this source code without permission from Roldan Turtor is prohibited.
 */

import { useEffect, useState } from 'react';
import { ArrowRight, Eye, EyeOff, X } from 'lucide-react';
import { verifyPasscode } from '../utils/passcode.js';
import './PasscodeGate.css';

const PasscodeGate = ({ open = true, onUnlock, onClose }) => {
  const [value, setValue] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState('');
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    if (!open) {
      setValue('');
      setShowPasscode(false);
      setError('');
      setShaking(false);
      return undefined;
    }

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = event => {
    event.preventDefault();
    if (verifyPasscode(value)) {
      setError('');
      setValue('');
      onUnlock();
      return;
    }

    setError('Incorrect passcode. Please try again.');
    setShaking(false);
    requestAnimationFrame(() => setShaking(true));
  };

  return (
    <div
      className="passcode-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Settings passcode"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className={`passcode-card ${shaking ? 'is-shaking' : ''}`}
        onAnimationEnd={() => setShaking(false)}
      >
        {onClose && (
          <button
            type="button"
            className="passcode-close"
            onClick={onClose}
            aria-label="Close passcode prompt"
          >
            <X size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}

        <div className="passcode-badge">
          <img
            src="./jrmsu-logo.png"
            alt="JRMSU Logo"
            className="passcode-logo"
            draggable={false}
          />
        </div>

        <div className="passcode-header">
          <h2 className="passcode-title">Settings Protected</h2>
          <p className="passcode-subtitle">Enter passcode to edit officials &amp; card settings</p>
        </div>

        <form className="passcode-form" onSubmit={handleSubmit} autoComplete="off">
          <label className="passcode-field">
            <span className="sr-only">Passcode</span>
            <div className={`passcode-input-wrap ${error ? 'has-error' : ''}`}>
              <input
                type={showPasscode ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="off"
                spellCheck={false}
                autoFocus
                placeholder="Enter passcode"
                aria-label="Passcode"
                value={value}
                onChange={e => {
                  setValue(e.target.value);
                  if (error) setError('');
                }}
              />
              <button
                type="button"
                className="passcode-toggle"
                aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                onClick={() => setShowPasscode(prev => !prev)}
              >
                {showPasscode ? (
                  <EyeOff size={15} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Eye size={15} strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>
          </label>

          {error && (
            <p className="passcode-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="passcode-submit" disabled={!value.trim()}>
            <span>Unlock Settings</span>
            <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </form>

        <p className="passcode-credit">Authorized access only · Made by Roldan Turtor</p>
      </div>
    </div>
  );
};

export default PasscodeGate;
