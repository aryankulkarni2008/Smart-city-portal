import React, { useState, useEffect } from 'react';
import { X, Landmark, Copy, Check, ShieldAlert, ArrowRight } from 'lucide-react';

export default function BankDetailsModal({ draftBooking, onProceedToPin, onClose }) {
  const [copied, setCopied] = useState(false);
  const accountNumber = '0000 1234 5678 9012';

  useEffect(() => {
    if (!draftBooking) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [draftBooking, onClose]);

  if (!draftBooking) return null;

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(accountNumber.replace(/\s+/g, ''));
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-text-heading/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bank-modal-title"
    >
      <div className="my-8 w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface-white shadow-2xl animate-popIn">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line bg-gradient-to-r from-brand-primary to-brand-dark px-6 py-4 text-surface-white">
          <div className="flex items-center gap-3">
            <Landmark className="h-6 w-6" aria-hidden="true" />
            <div>
              <h3 id="bank-modal-title" className="text-lg font-bold">
                Complete Your Payment
              </h3>
              <p className="text-xs text-surface-white/85">
                Ahilyanagar Smart City Hospitality Payment Gateway
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cancel payment"
            className="rounded-lg p-1.5 text-surface-white/90 transition-colors hover:bg-surface-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Demo Banner */}
          <div className="flex items-center gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-900">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span>DEMO – no real money is transferred. This is a simulated payment flow.</span>
          </div>

          {/* Amount Payable */}
          <div className="flex items-center justify-between rounded-2xl border border-brand-light/40 bg-surface-soft p-4">
            <div>
              <p className="text-xs font-medium text-text-muted">Amount Payable</p>
              <p className="mt-0.5 text-sm font-bold text-text-heading">
                {draftBooking.hotel} · {draftBooking.guests}{' '}
                {draftBooking.guests === 1 ? 'Guest' : 'Guests'}
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-extrabold text-brand-primary">
                ₹{draftBooking.amount}
              </span>
            </div>
          </div>

          {/* Bank Details */}
          <div className="divide-y divide-line rounded-2xl border border-line bg-surface-veryLight text-sm">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs text-text-muted">Bank Name</span>
              <span className="font-semibold text-text-heading">
                State Bank of India – Demo
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs text-text-muted">Account Holder Name</span>
              <span className="text-right font-semibold text-text-heading">
                Ahilyanagar Smart City Hospitality Desk
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <span className="text-xs text-text-muted">Account Number</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-text-heading">{accountNumber}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface-white px-2.5 py-1 text-xs font-semibold text-brand-primary transition-colors hover:border-brand-primary hover:bg-surface-soft"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs text-text-muted">IFSC Code</span>
              <span className="font-mono font-semibold text-text-heading">SBIN0000000</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs text-text-muted">Branch</span>
              <span className="font-semibold text-text-heading">Ahilyanagar Main</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs text-text-muted">UPI ID</span>
              <span className="font-mono font-semibold text-brand-primary">ahilyanagar@demo</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs text-text-muted">Payment Reference</span>
              <span className="font-mono text-xs font-semibold text-text-heading">
                {draftBooking.reference}
              </span>
            </div>
          </div>

          {/* Pay Button at Bottom */}
          <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-line bg-surface-white px-5 py-3 text-sm font-semibold text-text-heading transition-colors hover:border-brand-primary hover:bg-surface-soft"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onProceedToPin}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 py-3 text-base font-bold text-surface-white shadow-md transition-colors hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 sm:flex-none sm:min-w-[200px]"
            >
              Pay ₹{draftBooking.amount}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
