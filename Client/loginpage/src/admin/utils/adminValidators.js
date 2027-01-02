const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_RE = /^[6-9]\d{9}$/;
const POLICE_CONTACT_RE = /^(?:[6-9]\d{9}|0\d{2,4}[- ]?\d{6,8})$/;
const BANK_ACCOUNT_RE = /^\d{9,18}$/;
const IFSC_RE = /^[A-Z]{4}0[A-Z0-9]{6}$/;

export function validateRequired(value, label) {
  return String(value || '').trim() ? '' : `${label} is required.`;
}

export function validateEmailField(value) {
  const clean = String(value || '').trim();
  if (!clean) return 'Official email address is required.';
  if (!EMAIL_RE.test(clean) || clean.length > 254) return 'Enter a valid official email address.';
  return '';
}

export function validateMobileField(value) {
  const clean = String(value || '').replace(/\s+/g, '');
  if (!clean) return 'Contact number is required.';
  if (!MOBILE_RE.test(clean)) return 'Enter a valid 10-digit mobile number.';
  return '';
}

export function validatePoliceContactField(value) {
  const clean = String(value || '').trim();
  if (!clean) return 'Contact number is required.';
  if (!POLICE_CONTACT_RE.test(clean)) return 'Enter a valid 10-digit mobile or STD landline number.';
  return '';
}

export function validateBankAccountField(value) {
  const clean = String(value || '').replace(/\s+/g, '');
  if (!clean) return 'Bank account number is required.';
  if (!BANK_ACCOUNT_RE.test(clean)) return 'Enter a valid bank account number (9 to 18 digits).';
  return '';
}

export function validateIfscField(value) {
  const clean = String(value || '').trim().toUpperCase();
  if (!clean) return 'IFSC code is required.';
  if (!IFSC_RE.test(clean)) return 'Enter a valid 11-character IFSC code (e.g., SBIN0001234).';
  return '';
}

export function validateConsultationFeeField(value) {
  const clean = String(value ?? '').trim();
  if (!clean) return 'Consultation fee is required.';
  const num = Number(clean);
  if (!Number.isFinite(num) || num <= 0 || num > 100000) {
    return 'Enter a valid consultation fee between 1 and 100000.';
  }
  return '';
}

export function formatAdminDateTime(isoValue) {
  if (!isoValue) return '—';
  const date = new Date(isoValue);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}
