/*!
 * JRMSU ID Maker
 * Made by: Roldan Turtor
 * Copyright (c) 2026 Roldan Turtor. All rights reserved.
 *
 * Unauthorized copying, reproduction, modification, or redistribution
 * of this source code without permission from Roldan Turtor is prohibited.
 */

import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock } from 'lucide-react';
import { verifyPasscode } from '../utils/passcode.js';
import './PasscodeGate.css';

const PasscodeGate = ({ onUnlock }) => {
  const [value, setValue] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [error, setError] = useState('');
  const [shaking, setShaking] = useState(false);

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
    <div className="passcode-screen">
      <div className="stage-grid-bg" aria-hidden="true" />
      <main
        className={`passcode-card ${shaking ? 'is-shaking' : ''}`}
        onAnimationEnd={() => setShaking(false)}
        aria-label="Passcode access"
      >
        <div className="passcode-badge" aria-hidden="true">
          <Lock size={18} strokeWidth={2} />
        </div>

        <div className="passcode-header">
          <h1 className="passcode-title">ID Maker</h1>
          <p className="passcode-subtitle">Enter passcode to access the studio</p>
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
            <span>Unlock Studio</span>
            <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </form>

        <p className="passcode-credit">Made by Roldan Turtor</p>
      </main>
    </div>
  );
};

export default PasscodeGate;
