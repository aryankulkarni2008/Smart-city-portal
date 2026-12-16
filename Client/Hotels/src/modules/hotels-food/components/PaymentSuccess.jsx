import React from 'react';
import { CheckCircle2, FileText, ArrowDown } from 'lucide-react';

const BURST_PARTICLES = [
  { tx: '0px', ty: '-88px', size: 'h-3 w-3', color: 'bg-brand-primary', delay: '0.05s' },
  { tx: '62px', ty: '-62px', size: 'h-2.5 w-2.5', color: 'bg-brand-light', delay: '0.1s' },
  { tx: '88px', ty: '0px', size: 'h-3.5 w-3.5', color: 'bg-brand-dark', delay: '0.08s' },
  { tx: '62px', ty: '62px', size: 'h-2.5 w-2.5', color: 'bg-brand-primary', delay: '0.15s' },
  { tx: '0px', ty: '88px', size: 'h-3 w-3', color: 'bg-brand-light', delay: '0.12s' },
  { tx: '-62px', ty: '62px', size: 'h-2.5 w-2.5', color: 'bg-brand-dark', delay: '0.18s' },
  { tx: '-88px', ty: '0px', size: 'h-3.5 w-3.5', color: 'bg-brand-primary', delay: '0.06s' },
  { tx: '-62px', ty: '-62px', size: 'h-2.5 w-2.5', color: 'bg-brand-light', delay: '0.14s' },
  { tx: '34px', ty: '-80px', size: 'h-2 w-2', color: 'bg-surface-pale', delay: '0.2s' },
  { tx: '-34px', ty: '80px', size: 'h-2 w-2', color: 'bg-surface-pale', delay: '0.22s' },
  { tx: '80px', ty: '34px', size: 'h-2 w-2', color: 'bg-brand-light', delay: '0.16s' },
  { tx: '-80px', ty: '-34px', size: 'h-2 w-2', color: 'bg-brand-primary', delay: '0.19s' },
];

export default function PaymentSuccess({ booking, onViewTableStatus, onViewPass, onClose }) {
  if (!booking) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-text-heading/70 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-success-title"
    >
      <div className="my-8 w-full max-w-md rounded-2xl border border-line bg-surface-white p-7 text-center shadow-2xl animate-popIn">
        {/* Radiating Burst + Animated Tick */}
        <div className="relative mx-auto flex h-36 w-36 items-center justify-center">
          {/* Outer ripple ring */}
          <span
            className="absolute h-24 w-24 rounded-full border-2 border-brand-light/60 animate-rippleOut"
            aria-hidden="true"
          />

          {/* Outward radiating circles */}
          {BURST_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              style={{
                '--tx': p.tx,
                '--ty': p.ty,
                animationDelay: p.delay,
              }}
              className={`absolute rounded-full animate-radiate-out ${p.size} ${p.color}`}
              aria-hidden="true"
            />
          ))}

          {/* Main Red Circle with White Animated Tick */}
          <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-brand-primary shadow-lg shadow-brand-primary/35">
            <svg
              viewBox="0 0 52 52"
              className="h-12 w-12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 27 L22 35 L38 18"
                stroke="#FFFFFF"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="100"
                strokeDashoffset="100"
                className="animate-tickDraw"
              />
            </svg>
          </div>
        </div>

        <h3 id="payment-success-title" className="mt-2 text-2xl font-extrabold text-text-heading">
          Transaction Successful
        </h3>
        <p className="mt-1 flex items-center justify-center gap-1.5 text-sm font-semibold text-emerald-700">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Your table is booked!
        </p>

        {/* Booking Summary Box */}
        <div className="mt-5 space-y-2 rounded-2xl border border-line bg-surface-veryLight p-4 text-left text-xs">
          <div className="flex justify-between">
            <span className="text-text-muted">Transaction ID</span>
            <span className="font-mono font-bold text-text-heading">{booking.txnId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Booking ID</span>
            <span className="font-mono font-bold text-brand-primary">{booking.bookingId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Hotel</span>
            <span className="font-semibold text-text-heading">{booking.hotel}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Table &amp; Floor</span>
            <span className="font-semibold text-text-heading">
              {booking.tableNo} · {booking.floor}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Date &amp; Time</span>
            <span className="font-semibold text-text-heading">
              {booking.date} at {booking.slot}
            </span>
          </div>
          <div className="flex justify-between border-t border-line pt-2">
            <span className="font-semibold text-text-heading">Amount Paid</span>
            <span className="font-extrabold text-brand-primary">₹{booking.amount}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={onViewTableStatus}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-line bg-surface-white px-4 py-2.5 text-xs font-semibold text-text-heading transition-colors hover:border-brand-primary hover:bg-surface-soft"
          >
            <ArrowDown className="h-4 w-4 text-brand-primary" aria-hidden="true" />
            View Table Status
          </button>
          <button
            type="button"
            onClick={onViewPass}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-primary px-4 py-2.5 text-xs font-bold text-surface-white transition-colors hover:bg-brand-dark"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Download / View Pass
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-3 text-xs font-medium text-text-muted hover:text-brand-primary"
        >
          Close
        </button>
      </div>
    </div>
  );
}
