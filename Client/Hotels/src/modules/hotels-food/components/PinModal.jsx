import React, { useState, useEffect, useRef } from 'react';
import { Lock, X } from 'lucide-react';

export default function PinModal({ amount, onConfirm, onCancel }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
    const handleKey = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onCancel]);

  const handleChange = (e) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 6);
    setPin(val);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin.length < 4 || pin.length > 6) {
      setError('Please enter a valid 4 to 6 digit demo bank PIN.');
      return;
    }
    onConfirm();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-text-heading/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pin-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-surface-white p-6 shadow-2xl animate-popIn"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-pale text-brand-primary">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 id="pin-modal-title" className="text-lg font-bold text-text-heading">
                Enter your bank PIN
              </h3>
              <p className="text-xs text-text-muted">Paying ₹{amount} (Demo Simulation)</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel PIN entry"
            className="rounded-lg p-1 text-text-muted hover:bg-surface-soft hover:text-brand-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5">
          <label htmlFor="demo-bank-pin" className="block text-xs font-semibold text-text-heading">
            4–6 Digit PIN (never stored or logged)
          </label>
          <input
            ref={inputRef}
            id="demo-bank-pin"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            value={pin}
            onChange={handleChange}
            placeholder="••••"
            className="mt-2 w-full rounded-xl border border-line bg-surface-veryLight px-4 py-3 text-center font-mono text-2xl tracking-[0.6em] text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
          />
          {error && (
            <p className="mt-2 text-xs font-medium text-brand-primary" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-line bg-surface-white py-2.5 text-sm font-semibold text-text-heading transition-colors hover:border-brand-primary hover:bg-surface-soft"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-xl bg-brand-primary py-2.5 text-sm font-bold text-surface-white transition-colors hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1"
          >
            Confirm
          </button>
        </div>
      </form>
    </div>
  );
}
