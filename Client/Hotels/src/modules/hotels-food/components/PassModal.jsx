import React, { useEffect } from 'react';
import { X, Printer, QrCode, CheckCircle2 } from 'lucide-react';

export default function PassModal({ booking, onClose }) {
  useEffect(() => {
    if (!booking) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [booking, onClose]);

  if (!booking) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-text-heading/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pass-modal-title"
      onClick={onClose}
    >
      <div
        id="printable-pass"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border-2 border-brand-primary bg-surface-white shadow-2xl animate-popIn"
      >
        <div className="flex items-center justify-between bg-brand-primary px-6 py-4 text-surface-white">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-surface-white/85">
              Ahilyanagar Smart City · Dining Pass
            </p>
            <h3 id="pass-modal-title" className="text-lg font-extrabold">
              {booking.hotel}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pass modal"
            className="no-print rounded-lg p-1 text-surface-white/90 hover:bg-surface-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          {/* QR Placeholder */}
          <div className="flex items-center justify-between rounded-2xl border border-dashed border-brand-light bg-surface-veryLight p-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-line bg-surface-white text-brand-primary">
              <QrCode className="h-14 w-14" aria-hidden="true" />
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {booking.status}
              </span>
              <p className="mt-2 font-mono text-sm font-extrabold text-brand-primary">
                {booking.bookingId}
              </p>
              <p className="font-mono text-[11px] text-text-muted">Txn: {booking.txnId}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-surface-veryLight p-3">
              <span className="text-text-muted">Guest Name</span>
              <p className="mt-0.5 font-bold text-text-heading">{booking.name}</p>
            </div>
            <div className="rounded-xl bg-surface-veryLight p-3">
              <span className="text-text-muted">Phone</span>
              <p className="mt-0.5 font-bold text-text-heading">{booking.phone}</p>
            </div>
            <div className="rounded-xl bg-surface-veryLight p-3">
              <span className="text-text-muted">Table &amp; Floor</span>
              <p className="mt-0.5 font-bold text-brand-primary">
                {booking.tableNo} · {booking.floor}
              </p>
            </div>
            <div className="rounded-xl bg-surface-veryLight p-3">
              <span className="text-text-muted">Seating &amp; Guests</span>
              <p className="mt-0.5 font-bold text-text-heading">
                {booking.seating} ({booking.guests})
              </p>
            </div>
            <div className="rounded-xl bg-surface-veryLight p-3">
              <span className="text-text-muted">Date &amp; Slot</span>
              <p className="mt-0.5 font-bold text-text-heading">
                {booking.date} · {booking.slot}
              </p>
            </div>
            <div className="rounded-xl bg-surface-veryLight p-3">
              <span className="text-text-muted">Amount Paid</span>
              <p className="mt-0.5 font-extrabold text-brand-primary">₹{booking.amount}</p>
            </div>
          </div>

          <div className="no-print flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-line bg-surface-white py-2.5 text-sm font-semibold text-text-heading hover:border-brand-primary hover:bg-surface-soft"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-primary py-2.5 text-sm font-bold text-surface-white hover:bg-brand-dark"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print Pass
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
