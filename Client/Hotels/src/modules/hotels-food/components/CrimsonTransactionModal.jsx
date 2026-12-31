import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  MapPin,
  Receipt,
  Sparkles,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { BOOKING_CHARGE_PER_GUEST, MIN_BOOKING_CHARGE } from '../data/categories';
import { formatInr } from '../data/foodOrderConfig';

const PROCESSING_MESSAGES = {
  table: [
    'Checking table availability...',
    'Holding your preferred seating...',
    'Finalizing reservation...',
  ],
  food: [
    'Confirming your food order...',
    'Processing your order details...',
    'Finalizing your order...',
  ],
};

const SPARKLE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function RestaurantClocheSvg({ liftingOut = false }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-12 w-12"
      fill="none"
      aria-hidden="true"
    >
      {/* Floating / Lifting Cloche Dome Lid */}
      <g className={liftingOut ? 'ct-cloche-lid-lift' : 'ct-cloche-lid-float'}>
        <circle cx="32" cy="14" r="3.2" fill="#FFFFFF" />
        <path
          d="M12 40 C12 25.5 21 17 32 17 C43 17 52 25.5 52 40 Z"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="rgba(255, 255, 255, 0.14)"
        />
        <path
          d="M20 33 C21.5 26.5 25.5 22.5 31 21.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.85"
        />
      </g>

      {/* Serving Tray Base */}
      <g className={liftingOut ? 'ct-cloche-tray-fade' : ''}>
        <path
          d="M8 45 H56"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M15 49 H49"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.85"
        />
      </g>
    </svg>
  );
}

function VerifiedCheckmarkSvg() {
  return (
    <svg viewBox="0 0 52 52" className="h-11 w-11" fill="none" aria-hidden="true">
      <path
        d="M14 27.5 L22.5 36 L38.5 17.5"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ct-checkmark-path"
      />
    </svg>
  );
}

function ProcessingStatusBlock({
  isTable,
  activeAmount,
  activeRestaurantName,
  messages,
  onCancel,
}) {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setMsgIndex(1), 850);
    const t2 = window.setTimeout(() => setMsgIndex(2), 1750);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#B91C1C]">
          {isTable ? 'Table Reservation' : 'Online Food Order'} · {activeAmount}
        </p>
        <h2
          id="ct-modal-title"
          key={msgIndex}
          className="ct-message-fade mt-1.5 min-h-[2.25rem] text-xl font-extrabold text-[#1F2937] sm:text-2xl"
          aria-live="polite"
        >
          {messages[msgIndex]}
        </h2>
        <p className="mt-1 text-xs font-medium text-[#6B7280]">
          {activeRestaurantName}
        </p>
      </div>

      {/* Crimson Indeterminate Shimmer Progress Bar */}
      <div className="ct-indeterminate-track" aria-hidden="true">
        <div className="ct-indeterminate-bar" />
      </div>

      {/* Step Indicators */}
      <div className="flex items-center justify-center gap-2 pt-1" aria-hidden="true">
        {messages.map((m, idx) => (
          <span
            key={m}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx <= msgIndex ? 'w-6 bg-[#DC2626]' : 'w-2 bg-[#FEE2E2]'
            }`}
          />
        ))}
      </div>

      {onCancel && (
        <div className="pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-bold text-[#6B7280] transition-colors hover:border-[#DC2626] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Cancel Payment
          </button>
        </div>
      )}
    </div>
  );
}

export default function CrimsonTransactionModal({
  isOpen,
  type = 'table',
  phase = 'processing',
  booking = null,
  draftBooking = null,
  order = null,
  pendingSession = null,
  errorMessage = '',
  onCancel,
  onDone,
  onViewPass,
  onViewTableStatus,
  onDownloadBill,
  downloadingBill = false,
  billMessage = '',
  billError = '',
}) {
  const messages = PROCESSING_MESSAGES[type] || PROCESSING_MESSAGES.table;

  // Prevent background page scroll while modal is open
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Allow Escape key to cancel during processing/error or close ticket
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key !== 'Escape') return;
      if (phase === 'ticket' && onDone) onDone();
      else if ((phase === 'processing' || phase === 'error') && onCancel) onCancel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, phase, onCancel, onDone]);

  if (!isOpen) return null;

  const isTable = type === 'table';
  const activeRestaurantName = isTable
    ? booking?.hotel || draftBooking?.hotel || 'Selected Restaurant'
    : order?.hotel?.name || pendingSession?.hotel?.name || 'Selected Restaurant';
  const activeAmount = isTable
    ? formatInr(booking?.amount ?? draftBooking?.amount ?? 0)
    : formatInr(order?.grandTotal ?? pendingSession?.totals?.grandTotal ?? 0);

  const rawCharge = isTable && booking ? booking.guests * BOOKING_CHARGE_PER_GUEST : 0;

  const modalContent = (
    <div
      className="ct-backdrop backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ct-modal-title"
      data-testid="crimson-transaction-modal"
    >
      <div
        className={`ct-modal-card ${
          phase === 'ticket' ? 'max-w-xl' : 'max-w-md'
        }`}
      >
        {/* Top Crimson Accent Strip */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#991B1B] via-[#DC2626] to-[#B91C1C]" />

        {/* ================================================================
            STAGE A & B: RESTAURANT CLOCHE PROCESSING & CONFIRMATION MORPH
            ================================================================ */}
        {(phase === 'processing' || phase === 'checkmark') && (
          <div className="px-6 py-8 text-center sm:px-8 sm:py-10 space-y-6">
            <div className="ct-cloche-stage" data-testid="ct-cloche-stage">
              {/* Staggered concentric ripple rings */}
              <span className="ct-ripple-inner" aria-hidden="true" />
              <span className="ct-ripple-outer" aria-hidden="true" />

              {/* 8 Radial Sparkle Lines (shown only on confirmed checkmark) */}
              {phase === 'checkmark' &&
                SPARKLE_ANGLES.map((angle) => (
                  <span
                    key={angle}
                    className="ct-sparkle-line"
                    style={{ '--ct-angle': `${angle}deg` }}
                    aria-hidden="true"
                  />
                ))}

              {/* Circular Crimson Core Badge */}
              <div
                className={`ct-core-badge ${
                  phase === 'checkmark' ? 'ct-badge-morph' : ''
                }`}
              >
                {phase === 'processing' ? (
                  <RestaurantClocheSvg liftingOut={false} />
                ) : (
                  <div className="relative flex items-center justify-center">
                    <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <RestaurantClocheSvg liftingOut />
                    </span>
                    <VerifiedCheckmarkSvg />
                  </div>
                )}
              </div>
            </div>

            {phase === 'processing' ? (
              <ProcessingStatusBlock
                key={`${type}-${activeRestaurantName}`}
                isTable={isTable}
                activeAmount={activeAmount}
                activeRestaurantName={activeRestaurantName}
                messages={messages}
                onCancel={onCancel}
              />
            ) : (
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#16A34A]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified
                </span>
                <h2
                  id="ct-modal-title"
                  className="text-2xl font-extrabold text-[#1F2937]"
                >
                  {isTable ? 'Reservation Confirmed!' : 'Order Confirmed!'}
                </h2>
                <p className="text-xs font-medium text-[#6B7280]">
                  Preparing your digital confirmation ticket for {activeRestaurantName}...
                </p>
              </div>
            )}
          </div>
        )}

        {/* ================================================================
            STAGE ERROR: TRANSACTION FAILED / CANCELLED SAFETY GUARD
            ================================================================ */}
        {phase === 'error' && (
          <div className="px-6 py-8 text-center sm:px-8 space-y-5">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FEF2F2] border-2 border-[#FECACA] text-[#DC2626]">
              <AlertCircle className="h-8 w-8" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h2
                id="ct-modal-title"
                className="text-xl font-extrabold text-[#1F2937] sm:text-2xl"
              >
                Payment Could Not Be Completed
              </h2>
              <p className="text-sm font-medium text-[#6B7280]" role="alert">
                {errorMessage || 'Unable to verify payment details. Please review and try again.'}
              </p>
            </div>

            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={onCancel}
                className="ct-btn-primary ct-shimmer-btn inline-flex items-center justify-center rounded-xl px-6 py-2.5 text-sm font-bold"
              >
                Return to Payment
              </button>
            </div>
          </div>
        )}

        {/* ================================================================
            STAGE C (TABLE BOOKING): DIGITAL TABLE RESERVATION TICKET
            ================================================================ */}
        {phase === 'ticket' && isTable && booking && (
          <div className="ct-ticket-shimmer-shell" data-testid="table-reservation-ticket">
            {/* Ticket Header */}
            <div className="bg-gradient-to-r from-[#DC2626] via-[#B91C1C] to-[#991B1B] px-6 py-5 text-white">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 border border-white/30">
                    <Sparkles className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-white/85">
                      Digital Table Reservation
                    </p>
                    <h2 id="ct-modal-title" className="text-xl font-extrabold text-white">
                      Table Reserved Successfully
                    </h2>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#16A34A] px-3 py-1 text-[11px] font-extrabold text-white shadow-xs">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {booking.status || 'Confirmed'}
                </span>
              </div>
            </div>

            {/* Ticket Body */}
            <div className="px-6 py-5 space-y-4">
              {/* Stagger 1 (100ms): Reservation ID */}
              <div className="ct-stagger-1 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                    Reservation ID
                  </span>
                  <p className="font-mono text-base font-extrabold text-[#DC2626]">
                    {booking.bookingId}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                    Transaction Reference
                  </span>
                  <p className="font-mono text-xs font-bold text-[#1F2937]">
                    {booking.txnId}
                  </p>
                </div>
              </div>

              {/* Stagger 2 (200ms): Restaurant Name, Customer, Guests, Date & Time */}
              <div className="ct-stagger-2 rounded-xl border border-[#E5E7EB] bg-white p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E5E7EB] pb-2.5">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                      Restaurant Name
                    </span>
                    <p className="text-base font-extrabold text-[#1F2937]">{booking.hotel}</p>
                    {booking.location && (
                      <p className="text-xs text-[#6B7280]">{booking.location}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                      Customer Name
                    </span>
                    <p className="text-sm font-bold text-[#1F2937]">{booking.name}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-lg bg-[#FFFBF5] border border-[#FEE2E2] p-2.5">
                    <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-[#6B7280]">
                      <Users className="h-3 w-3 text-[#DC2626]" aria-hidden="true" />
                      Guests
                    </span>
                    <p className="mt-1 font-extrabold text-[#1F2937]">
                      {booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#FFFBF5] border border-[#FEE2E2] p-2.5">
                    <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-[#6B7280]">
                      <Calendar className="h-3 w-3 text-[#DC2626]" aria-hidden="true" />
                      Date
                    </span>
                    <p className="mt-1 font-extrabold text-[#1F2937]">{booking.date}</p>
                  </div>
                  <div className="rounded-lg bg-[#FFFBF5] border border-[#FEE2E2] p-2.5">
                    <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-[#6B7280]">
                      <Clock className="h-3 w-3 text-[#DC2626]" aria-hidden="true" />
                      Time
                    </span>
                    <p className="mt-1 font-extrabold text-[#1F2937]">{booking.slot}</p>
                  </div>
                </div>
              </div>

              {/* Stagger 3 (300ms): Seating Type, Charge, Perforated Divider & Done */}
              <div className="ct-stagger-3 space-y-3">
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
                    <span className="text-[10px] font-bold uppercase text-[#6B7280]">
                      Seating Type
                    </span>
                    <p className="mt-0.5 font-extrabold text-[#1F2937]">
                      {booking.seating} ({booking.tableNo} · {booking.floor})
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
                    <span className="text-[10px] font-bold uppercase text-[#6B7280]">
                      Booking Charge
                    </span>
                    <p className="mt-0.5 font-semibold text-[#1F2937]">
                      ₹{BOOKING_CHARGE_PER_GUEST}/guest
                      {rawCharge < MIN_BOOKING_CHARGE ? ` (min ₹${MIN_BOOKING_CHARGE})` : ''}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] p-3">
                    <span className="text-[10px] font-bold uppercase text-[#B91C1C]">
                      Amount Paid
                    </span>
                    <p className="mt-0.5 text-base font-extrabold text-[#DC2626] tabular-nums">
                      ₹{booking.amount}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-3">
                    <span className="text-[10px] font-bold uppercase text-[#15803D]">
                      Payment Status
                    </span>
                    <p className="mt-0.5 font-extrabold text-[#16A34A]">
                      Paid · Confirmed
                    </p>
                  </div>
                </div>

                {/* Perforated Ticket Divider */}
                <div className="ct-ticket-divider" aria-hidden="true">
                  <span className="ct-ticket-notch-left" />
                  <span className="ct-ticket-divider-line" />
                  <span className="ct-ticket-notch-right" />
                </div>

                <p className="text-center text-[11px] text-[#6B7280]">
                  Simulated reservation confirmation · No real money was transferred.
                </p>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  {onViewPass && (
                    <button
                      type="button"
                      onClick={onViewPass}
                      className="ct-btn-secondary inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm"
                    >
                      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Download / View Pass
                    </button>
                  )}
                  {onViewTableStatus && (
                    <button
                      type="button"
                      onClick={onViewTableStatus}
                      className="ct-btn-secondary inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm"
                    >
                      Table Status
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onDone}
                    className="ct-btn-primary ct-shimmer-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-extrabold sm:text-sm"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            STAGE C (FOOD ORDERING): DIGITAL FOOD ORDER CONFIRMATION TICKET
            ================================================================ */}
        {phase === 'ticket' && !isTable && order && (
          <div className="ct-ticket-shimmer-shell flex max-h-[88vh] flex-col" data-testid="food-order-ticket">
            {/* Ticket Header */}
            <div className="shrink-0 bg-gradient-to-r from-[#DC2626] via-[#B91C1C] to-[#991B1B] px-6 py-5 text-white">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 border border-white/30">
                    <UtensilsCrossed className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-white/85">
                      Digital Food Order Confirmation
                    </p>
                    <h2 id="ct-modal-title" className="text-xl font-extrabold text-white">
                      Order Placed Successfully
                    </h2>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#16A34A] px-3 py-1 text-[11px] font-extrabold text-white shadow-xs">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Paid
                </span>
              </div>
            </div>

            {/* Ticket Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {/* Stagger 1 (100ms): Order ID & Transaction Reference */}
              <div className="ct-stagger-1 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                    Order ID
                  </span>
                  <p className="font-mono text-base font-extrabold text-[#DC2626]">
                    {order.orderId}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                    Transaction Reference
                  </span>
                  <p className="font-mono text-xs font-bold text-[#1F2937]">
                    {order.transactionId}
                  </p>
                </div>
              </div>

              {/* Stagger 2 (200ms): Restaurant, Customer & Itemized Order List */}
              <div className="ct-stagger-2 rounded-xl border border-[#E5E7EB] bg-white p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E5E7EB] pb-2.5">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                      Restaurant Name
                    </span>
                    <p className="text-base font-extrabold text-[#1F2937]">
                      {order.hotel?.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                      Customer Name
                    </span>
                    <p className="text-sm font-bold text-[#1F2937]">
                      {order.customer?.fullName}
                    </p>
                  </div>
                </div>

                {/* Ordered Food Items */}
                <div className="space-y-1.5">
                  <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                    <Receipt className="h-3 w-3 text-[#DC2626]" aria-hidden="true" />
                    Ordered Food Items
                  </span>
                  <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1">
                    {(order.items || []).map((item, idx) => {
                      const lineTotal =
                        item.lineTotal ?? Number(item.unitPrice) * Number(item.quantity);
                      return (
                        <div
                          key={item.entryKey || `${item.itemId}-${idx}`}
                          className="flex items-center justify-between gap-2 rounded-lg bg-[#FFFBF5] border border-[#FEE2E2] px-3 py-2 text-xs"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-[#1F2937] truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#6B7280]">
                              {formatInr(item.unitPrice)} × {item.quantity}
                            </p>
                          </div>
                          <span className="shrink-0 font-extrabold text-[#1F2937] tabular-nums">
                            {formatInr(lineTotal)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Stagger 3 (300ms): Subtotal, GST, Total Paid, Delivery Address, Divider & Actions */}
              <div className="ct-stagger-3 space-y-3">
                <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#6B7280]">Subtotal</span>
                    <span className="font-bold text-[#1F2937] tabular-nums">
                      {formatInr(order.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B7280]">
                      Applicable GST ({order.gstPercent}%)
                    </span>
                    <span className="font-bold text-[#1F2937] tabular-nums">
                      {formatInr(order.gstAmount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-2 text-sm">
                    <span className="font-extrabold text-[#1F2937]">Total Amount Paid</span>
                    <span className="text-base font-extrabold text-[#DC2626] tabular-nums">
                      {formatInr(order.grandTotal)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs">
                  <div className="rounded-xl border border-[#E5E7EB] bg-white p-3 sm:col-span-2">
                    <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-[#6B7280]">
                      <MapPin className="h-3 w-3 text-[#DC2626]" aria-hidden="true" />
                      Delivery Address
                    </span>
                    <p className="mt-1 font-semibold text-[#1F2937] leading-snug">
                      {order.customer?.address}
                      {order.customer?.pincode ? ` — ${order.customer.pincode}` : ''}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-3">
                    <span className="text-[10px] font-bold uppercase text-[#15803D]">
                      Payment Status
                    </span>
                    <p className="mt-1 font-extrabold text-[#16A34A]">
                      Payment Successful
                    </p>
                  </div>
                </div>

                {/* Perforated Ticket Divider */}
                <div className="ct-ticket-divider" aria-hidden="true">
                  <span className="ct-ticket-notch-left" />
                  <span className="ct-ticket-divider-line" />
                  <span className="ct-ticket-notch-right" />
                </div>

                {billMessage && (
                  <p className="text-center text-xs font-bold text-[#16A34A]" role="status">
                    {billMessage}
                  </p>
                )}
                {billError && (
                  <p className="text-center text-xs font-bold text-[#DC2626]" role="alert">
                    {billError}
                  </p>
                )}

                <p className="text-center text-[11px] text-[#6B7280]">
                  Simulated payment confirmation · No real money was transferred.
                </p>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  {onDownloadBill && (
                    <button
                      type="button"
                      onClick={onDownloadBill}
                      disabled={downloadingBill}
                      className="ct-btn-secondary inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {downloadingBill ? 'Generating PDF...' : 'Download Your Bill'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onDone}
                    className="ct-btn-primary ct-shimmer-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-extrabold sm:text-sm"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
