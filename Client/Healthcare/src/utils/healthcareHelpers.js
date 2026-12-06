export const CONSULTATION_FEE = 500;
export const MAX_SLOTS_PER_SUNDAY = 10;

export const AHILYANAGAR_AREAS = [
  'Savedi',
  'Tarakpur',
  'Kedgaon',
  'Nagapur MIDC',
  'Bhingar',
  'Pipeline Road',
  'Gulmohar Road',
  'Tapovan Road',
  'Bolhegaon',
  'Burhan Nagar',
  'Other',
];

export const AREA_COORDINATES = {
  Savedi: [19.1235, 74.7365],
  Tarakpur: [19.1045, 74.7398],
  Kedgaon: [19.0642, 74.7068],
  'Nagapur MIDC': [19.1605, 74.7035],
  Bhingar: [19.0938, 74.7775],
  'Pipeline Road': [19.1288, 74.7422],
  'Gulmohar Road': [19.1185, 74.7335],
  'Tapovan Road': [19.1318, 74.7485],
  Bolhegaon: [19.1485, 74.7165],
  'Burhan Nagar': [19.0762, 74.7565],
  Other: [19.0948, 74.7480],
};

/**
 * Validates a 10-digit Indian mobile number starting with 6-9.
 */
export function isValidIndianMobile(value) {
  if (typeof value !== 'string') return false;
  const cleaned = value.trim();
  return /^[6-9]\d{9}$/.test(cleaned);
}

/**
 * Validates a 6-digit Indian pincode.
 */
export function isValidPincode(value) {
  if (typeof value !== 'string') return false;
  const cleaned = value.trim();
  return /^\d{6}$/.test(cleaned);
}

/**
 * Validates an IFSC code (e.g., SBIN0001234).
 */
export function isValidIfsc(value) {
  if (typeof value !== 'string') return false;
  return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(value.trim().toUpperCase());
}

/**
 * Derives the Ahilyanagar area/zone from an address string.
 */
export function deriveArea(address = '') {
  const lower = address.toLowerCase();
  if (lower.includes('pipeline road')) return 'Pipeline Road';
  if (lower.includes('gulmohar road')) return 'Gulmohar Road';
  if (lower.includes('tapovan road')) return 'Tapovan Road';
  if (lower.includes('nagapur') || lower.includes('midc')) return 'Nagapur MIDC';
  if (lower.includes('bolhegaon')) return 'Bolhegaon';
  if (lower.includes('burhan nagar')) return 'Burhan Nagar';
  if (lower.includes('tarakpur')) return 'Tarakpur';
  if (lower.includes('kedgaon')) return 'Kedgaon';
  if (lower.includes('bhingar')) return 'Bhingar';
  if (lower.includes('savedi')) return 'Savedi';
  return 'Other';
}

/**
 * Extracts the 6-digit pincode from an address string.
 */
export function extractPincode(address = '') {
  const match = address.match(/\b(\d{6})\b/);
  return match ? match[1] : '414001';
}

/**
 * Generates deterministic jittered lat/lng around an area so markers never overlap.
 */
export function getAreaCoordinatesWithJitter(area, index = 0) {
  const base = AREA_COORDINATES[area] || AREA_COORDINATES.Other;
  const angle = (index * 137.5 * Math.PI) / 180;
  const radius = 0.002 + ((index % 5) * 0.0012);
  return {
    lat: Number((base[0] + Math.cos(angle) * radius).toFixed(5)),
    lng: Number((base[1] + Math.sin(angle) * radius).toFixed(5)),
  };
}

/**
 * Returns the next upcoming Sunday from the given date.
 * If today is Sunday, uses today only if current time is before 10:00 AM, otherwise next Sunday.
 */
export function getNextSunday(date = new Date()) {
  const current = new Date(date);
  const day = current.getDay();
  const hour = current.getHours();

  let daysToAdd = (7 - day) % 7;
  if (day === 0 && hour >= 10) {
    daysToAdd = 7;
  }

  const next = new Date(current);
  next.setDate(current.getDate() + daysToAdd);
  next.setHours(10, 0, 0, 0);

  const isoKey = [
    next.getFullYear(),
    String(next.getMonth() + 1).padStart(2, '0'),
    String(next.getDate()).padStart(2, '0'),
  ].join('-');

  const displayLabel = next.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return { dateObj: next, isoKey, displayLabel };
}

/**
 * Builds sequential 36-minute slots from 10:00 AM to 4:00 PM (10 slots).
 */
export function buildSundaySlots() {
  const slots = [];
  const startMinutes = 10 * 60; // 10:00 AM
  const stepMinutes = 36; // 10 slots -> 10:00 AM to 3:24 PM (ends by 4:00 PM)

  for (let i = 0; i < MAX_SLOTS_PER_SUNDAY; i += 1) {
    const total = startMinutes + i * stepMinutes;
    const h24 = Math.floor(total / 60);
    const mins = total % 60;
    const period = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 > 12 ? h24 - 12 : h24 === 0 ? 12 : h24;
    const label = `${String(h12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${period}`;
    slots.push({ index: i, label });
  }
  return slots;
}

/**
 * Generates a demo receipt ID formatted as TXN-DEMO-2026XXXX.
 */
export function generateDemoReceiptId() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `TXN-DEMO-2026${rand}`;
}

/**
 * Derives live stats counts from category arrays.
 */
export function deriveStatsCounts(categoriesState) {
  const allFacilities = Object.values(categoriesState || {}).flat();
  const specialtySet = new Set();
  allFacilities.forEach((item) => {
    const list = item.specialties || item.vaccines || item.organsHandled || [];
    list.forEach((s) => specialtySet.add(s));
  });
  return {
    totalFacilities: allFacilities.length,
    uniqueSpecialties: specialtySet.size,
  };
}
