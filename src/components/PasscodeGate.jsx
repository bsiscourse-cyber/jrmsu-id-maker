/*!
 * JRMSU ID Maker
 * Made by: Roldan Turtor
 * Copyright (c) 2026 Roldan Turtor. All rights reserved.
 *
 * Unauthorized copying, reproduction, modification, or redistribution
 * of this source code without permission from Roldan Turtor is prohibited.
 *
 * UI adapted from Uiverse.io by Praashoo7 - https://uiverse.io/Praashoo7/slippery-treefrog-69
 * MIT License, Copyright (c) Praashoo7 (Prashant)
 */

import { useEffect, useRef, useState } from 'react';
import { verifyPasscode } from '../utils/passcode.js';
import './PasscodeGate.css';

const PIN_LENGTH = 4;
const EMPTY_DIGITS = () => Array(PIN_LENGTH).fill('');

const PasscodeGate = ({ open = true, onUnlock, onClose }) => {
  const [digits, setDigits] = useState(EMPTY_DIGITS);
  const [error, setError] = useState('');
  const [shaking, setShaking] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (!open) {
      setDigits(EMPTY_DIGITS);
      setError('');
      setShaking(false);
      return undefined;
    }

    const focusTimer = requestAnimationFrame(() => {
      inputRefs.current[0]?.focus();
    });

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const code = digits.join('');

  const handleDigitChange = (index, rawValue) => {
    const cleaned = String(rawValue || '').replace(/\D/g, '');
    if (error) setError('');

    if (!cleaned) {
      setDigits(prev => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    if (cleaned.length > 1) {
      // Handle multi-digit paste or autofill across remaining slots
      setDigits(prev => {
        const next = [...prev];
        for (let i = 0; i < cleaned.length && index + i < PIN_LENGTH; i += 1) {
          next[index + i] = cleaned[i];
        }
        return next;
      });
      const focusIdx = Math.min(PIN_LENGTH - 1, index + cleaned.length);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    setDigits(prev => {
      const next = [...prev];
      next[index] = cleaned;
      return next;
    });

    if (index < PIN_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (index, event) => {
    if (event.key === 'Backspace') {
      if (digits[index]) {
        event.preventDefault();
        setDigits(prev => {
          const next = [...prev];
          next[index] = '';
          return next;
        });
        if (error) setError('');
      } else if (index > 0) {
        event.preventDefault();
        setDigits(prev => {
          const next = [...prev];
          next[index - 1] = '';
          return next;
        });
        inputRefs.current[index - 1]?.focus();
        if (error) setError('');
      }
      return;
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === 'ArrowRight' && index < PIN_LENGTH - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (index, event) => {
    const pasted = event.clipboardData?.getData('text') || '';
    const cleaned = pasted.replace(/\D/g, '');
    if (!cleaned) return;
    event.preventDefault();
    handleDigitChange(index, cleaned);
  };

  const handleSubmit = event => {
    event.preventDefault();
    if (verifyPasscode(code)) {
      setError('');
      setDigits(EMPTY_DIGITS);
      onUnlock();
      return;
    }

    setError('Incorrect passcode. Please try again.');
    setDigits(EMPTY_DIGITS);
    setShaking(false);
    requestAnimationFrame(() => {
      setShaking(true);
      inputRefs.current[0]?.focus();
    });
  };

  return (
    <div
      className="passcode-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Settings passcode verification"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <form
        className={`passcode-form-card ${shaking ? 'is-shaking' : ''}`}
        onSubmit={handleSubmit}
        onAnimationEnd={() => setShaking(false)}
        autoComplete="off"
      >
        <p className="passcode-heading">Verify</p>

        <img
          src="./jrmsu-logo.png"
          alt="JRMSU Logo"
          className="passcode-logo"
          width={60}
          height={60}
          draggable={false}
        />

        <div className="passcode-box" role="group" aria-label="4-digit passcode">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={el => {
                inputRefs.current[index] = el;
              }}
              className={`passcode-digit-input ${error ? 'has-error' : ''}`}
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              autoComplete="one-time-code"
              enterKeyHint={index === PIN_LENGTH - 1 ? 'done' : 'next'}
              aria-label={`Passcode digit ${index + 1}`}
              value={digit}
              onFocus={e => e.target.select()}
              onChange={e => handleDigitChange(index, e.target.value)}
              onKeyDown={e => handleDigitKeyDown(index, e)}
              onPaste={e => handlePaste(index, e)}
            />
          ))}
        </div>

        <p className="passcode-error" role="alert" aria-live="polite">
          {error}
        </p>

        <div className="passcode-actions">
          <button type="submit" className="passcode-btn passcode-btn-submit" disabled={code.length < PIN_LENGTH}>
            Submit
          </button>
          <button type="button" className="passcode-btn passcode-btn-back" onClick={onClose}>
            Back
          </button>
        </div>

        <p className="passcode-credit">Made by Roldan Turtor</p>
      </form>
    </div>
  );
};

export default PasscodeGate;
