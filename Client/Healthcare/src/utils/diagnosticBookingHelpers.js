export const DEMO_DIAG_PIN = '1234';
export const DIAG_PAYMENT_TIMEOUT_SECONDS = 120;
export const DIAG_DEMO_GST_PERCENT = 18;

const DIAG_COUNTER_KEY = 'ahilyanagar_diag_id_counter_v1';
export const DIAG_BOOKED_SLOTS_KEY = 'ahilyanagar_diag_booked_slots_v1';

/**
 * Generates unique sequential IDs for Diagnostic Bookings:
 * Booking ID: AHC-DIAG-2026-000001
 * Transaction ID: DEMO-DIAG-2026-000001
 * Receipt ID: AHC-REC-2026-000001
 */
export function generateDiagnosticBookingIds() {
  const year = new Date().getFullYear();
  let seq = 1;
  try {
    const raw = localStorage.getItem(DIAG_COUNTER_KEY);
    const prev = raw ? parseInt(raw, 10) : 0;
    seq = Number.isFinite(prev) && prev >= 0 ? prev + 1 : 1;
    localStorage.setItem(DIAG_COUNTER_KEY, String(seq));
  } catch {
    seq = Math.floor(100000 + Math.random() * 899999);
  }

  const padded = String(seq).padStart(6, '0');
  const suffix = Math.floor(10 + Math.random() * 89);
  return {
    bookingId: `AHC-DIAG-${year}-${padded}`,
    transactionId: `DEMO-DIAG-${year}-${padded}${suffix}`,
    receiptId: `AHC-REC-${year}-${padded}`,
  };
}

export function makeDiagnosticSlotKey(centerId, dateStr, slotLabel) {
  return `${centerId}__${dateStr}__${slotLabel}`;
}

export function loadDiagnosticBookedSlots() {
  try {
    const raw = localStorage.getItem(DIAG_BOOKED_SLOTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDiagnosticBookedSlot(centerId, dateStr, slotLabel) {
  const key = makeDiagnosticSlotKey(centerId, dateStr, slotLabel);
  try {
    const existing = loadDiagnosticBookedSlots();
    if (!existing.includes(key)) {
      localStorage.setItem(DIAG_BOOKED_SLOTS_KEY, JSON.stringify([...existing, key]));
    }
  } catch {
    // Ignore storage errors
  }
  return key;
}

export function calculateDiagnosticBill(selectedServices = [], gstEnabled = false, gstPercent = DIAG_DEMO_GST_PERCENT) {
  const subtotal = selectedServices.reduce((sum, s) => sum + (Number(s.price) || 0), 0);
  const gstAmount = gstEnabled ? Math.round((subtotal * gstPercent) / 100) : 0;
  return {
    subtotal,
    gstEnabled,
    gstPercent: gstEnabled ? gstPercent : 0,
    gstAmount,
    grandTotal: subtotal + gstAmount,
  };
}
