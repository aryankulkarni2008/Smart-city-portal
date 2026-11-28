const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const validateEmail = (v) =>
  !v.trim() ? 'Email address is required.' : !EMAIL_RE.test(v.trim()) ? 'Enter a valid email address.' : '';

export const validateLoginPassword = (v) => (!v ? 'Password is required.' : '');

export const validatePassword = (v) => {
  if (!v) return 'Password is required.';
  if (v.length < 8) return 'Use at least 8 characters.';
  if (!/[a-z]/.test(v) || !/[A-Z]/.test(v) || !/\d/.test(v)) return 'Include an upper-case letter, a lower-case letter and a number.';
  return '';
};

export const passwordStrength = (v) => {
  let s = 0;
  if (v.length >= 8) s++;
  if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
  if (/\d/.test(v)) s++;
  if (/[^A-Za-z0-9]/.test(v) || v.length >= 12) s++;
  return s; // 0–4
};

export const validateName = (v) =>
  !v.trim() ? 'Full name is required.' : v.trim().length < 3 ? 'Enter your full name.' : !/^[\p{L}\s.'-]+$/u.test(v.trim()) ? 'Name can contain letters and spaces only.' : '';

export const validateDob = (v) => {
  if (!v) return 'Date of birth is required.';
  const d = new Date(v);
  const now = new Date();
  if (Number.isNaN(d.getTime()) || d.getFullYear() < 1900) return 'Enter a valid date of birth.';
  if (d > now) return 'Date of birth cannot be in the future.';
  const age = now.getFullYear() - d.getFullYear() - (now < new Date(now.getFullYear(), d.getMonth(), d.getDate()) ? 1 : 0);
  return age < 18 ? 'You must be at least 18 years old to register.' : '';
};

export const validateGender = (v) => (v ? '' : 'Please select a gender option.');
export const validateAddress = (v) =>
  !v.trim() ? 'Address is required.' : v.trim().length < 10 ? 'Enter your complete address.' : '';
export const validateConfirm = (pw, c) => (!c ? 'Please confirm your password.' : pw !== c ? 'Passwords do not match.' : '');
