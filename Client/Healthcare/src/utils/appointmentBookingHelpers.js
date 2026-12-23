export const BOOKING_CATEGORIES = ['hospitals', 'clinics', 'dental', 'eye'];

export const BOOKING_CATEGORY_LABELS = {
  hospitals: 'Doctor Directory',
  clinics: 'Clinics & Dispensaries',
  dental: 'Dental Clinics',
  eye: 'Eye Hospital',
};

export const DEMO_PAYMENT_PIN = '1234';
export const PAYMENT_TIMEOUT_SECONDS = 120;
export const DEMO_GST_PERCENT = 18;

const COUNTER_STORAGE_KEY = 'ahilyanagar_booking_id_counter_v1';
export const BOOKED_SLOTS_STORAGE_KEY = 'ahilyanagar_booked_slots_v1';
export const CATEGORY_APPOINTMENTS_STORAGE_KEY = 'ahilyanagar_category_appointments_v1';

/**
 * Generates sequential + unique IDs for Appointment, Transaction, and Receipt:
 * e.g., AHC-APT-2026-000001, DEMO-HC-2026-000001, AHC-REC-2026-000001
 */
export function generateUniqueBookingIds() {
  const year = new Date().getFullYear();
  let seq = 1;
  try {
    const raw = localStorage.getItem(COUNTER_STORAGE_KEY);
    const prev = raw ? parseInt(raw, 10) : 0;
    seq = Number.isFinite(prev) && prev >= 0 ? prev + 1 : 1;
    localStorage.setItem(COUNTER_STORAGE_KEY, String(seq));
  } catch {
    seq = Math.floor(100000 + Math.random() * 899999);
  }

  const padded = String(seq).padStart(6, '0');
  const suffix = Math.floor(10 + Math.random() * 89);
  return {
    appointmentId: `AHC-APT-${year}-${padded}`,
    transactionId: `DEMO-HC-${year}-${padded}${suffix}`,
    receiptId: `AHC-REC-${year}-${padded}`,
  };
}

export function getTodayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isPastDate(dateStr) {
  if (!dateStr) return true;
  return dateStr < getTodayIsoDate();
}

export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function makeSlotKey(doctorId, dateStr, slotLabel) {
  return `${doctorId}__${dateStr}__${slotLabel}`;
}

export function loadBookedSlots() {
  try {
    const raw = localStorage.getItem(BOOKED_SLOTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookedSlot(doctorId, dateStr, slotLabel) {
  const key = makeSlotKey(doctorId, dateStr, slotLabel);
  try {
    const existing = loadBookedSlots();
    if (!existing.includes(key)) {
      localStorage.setItem(BOOKED_SLOTS_STORAGE_KEY, JSON.stringify([...existing, key]));
    }
  } catch {
    // Ignore storage errors
  }
  return key;
}

export function formatCountdownMMSS(seconds) {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function calculateFeeBreakdown(consultationFee, gstEnabled = false, gstPercent = DEMO_GST_PERCENT) {
  const fee = Number(consultationFee) || 0;
  const gstAmount = gstEnabled ? Math.round((fee * gstPercent) / 100) : 0;
  return {
    consultationFee: fee,
    gstEnabled,
    gstPercent: gstEnabled ? gstPercent : 0,
    gstAmount,
    totalPayable: fee + gstAmount,
  };
}
