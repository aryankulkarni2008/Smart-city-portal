import React from 'react';

const CIRCLES = [
  { size: 'h-3.5 w-3.5', color: 'bg-brand-primary', delay: '0s' },
  { size: 'h-4 w-4', color: 'bg-brand-light', delay: '0.18s' },
  { size: 'h-5 w-5', color: 'bg-brand-dark', delay: '0.36s' },
  { size: 'h-4 w-4', color: 'bg-brand-primary', delay: '0.54s' },
  { size: 'h-3.5 w-3.5', color: 'bg-brand-light', delay: '0.72s' },
  { size: 'h-4 w-4', color: 'bg-brand-dark', delay: '0.9s' },
  { size: 'h-3 w-3', color: 'bg-brand-primary', delay: '1.08s' },
];

export default function PaymentProcessing() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-text-heading/70 p-4 backdrop-blur-md"
      role="status"
      aria-live="polite"
    >
      <div className="flex w-full max-w-md flex-col items-center rounded-2xl border border-line bg-surface-white p-8 text-center shadow-2xl">
        <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-2xl bg-surface-soft">
          {CIRCLES.map((circle, idx) => (
            <span
              key={idx}
              style={{ animationDelay: circle.delay }}
              className={`absolute rounded-full animate-flowRight ${circle.size} ${circle.color}`}
            />
          ))}
        </div>

        <h3 className="mt-6 text-xl font-bold text-text-heading">
          Processing your transaction…
        </h3>
        <p className="mt-1.5 text-xs text-text-muted">
          Verifying demo payment &amp; assigning your dining table. Please wait.
        </p>
      </div>
    </div>
  );
}
