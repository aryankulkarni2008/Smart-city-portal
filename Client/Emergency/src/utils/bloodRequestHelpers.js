export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export const RELATIONSHIP_OPTIONS = [
  "Father",
  "Mother",
  "Son",
  "Daughter",
  "Brother",
  "Sister",
  "Husband",
  "Wife",
  "Relative",
  "Friend",
  "Other",
];

export const BLOOD_REQUEST_STATUSES = {
  SUBMITTED: "Submitted",
  AWAITING_CONFIRMATION: "Awaiting Blood Bank Confirmation",
  AVAILABILITY_CONFIRMED: "Availability Confirmed",
  APPROVED: "Approved",
  FULFILLED: "Fulfilled",
  REJECTED_UNAVAILABLE: "Rejected / Unavailable",
};

export const UNIT_VOLUME_ML = 400;

export const DEFAULT_DEMO_CHARGES = {
  processingChargePerUnit: 350,
  testingChargePerUnit: 250,
  serviceChargeFlat: 100,
  taxEnabled: false,
  taxPercent: 0,
};

export const MAX_PRESCRIPTION_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_PRESCRIPTION_EXTENSIONS = ["jpg", "jpeg", "png", "pdf"];
export const ALLOWED_PRESCRIPTION_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "application/pdf",
];

const BLOOD_REQUESTS_STORAGE_KEY = "ahilyanagar_blood_requests_v1";
const BLOOD_BANKS_CUSTOM_STORAGE_KEY = "ahilyanagar_custom_blood_banks_v1";
const REQ_COUNTER_KEY = "ahilyanagar_blood_req_counter_v1";
const TXN_COUNTER_KEY = "ahilyanagar_blood_txn_counter_v1";
const REC_COUNTER_KEY = "ahilyanagar_blood_rec_counter_v1";

// Private in-memory prescription store (never exposed publicly or embedded in PDFs)
const privatePrescriptionMemoryStore = new Map();
const PRESCRIPTION_SESSION_PREFIX = "ahilyanagar_private_rx_";

export function getEmergencyBasePath(pathname = "") {
  return pathname.startsWith("/emergency") ? "/emergency" : "";
}

export function isValidEmail(value) {
  if (typeof value !== "string") return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+\s*$/.test(value.trim());
}

export function isValidPhone(value) {
  if (typeof value !== "string") return false;
  const digits = value.replace(/\D/g, "");
  return /^[6-9]\d{9}$/.test(digits);
}

export function isValidOptionalPhone(value) {
  if (!value || !value.trim()) return true;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 12;
}

export function validatePrescriptionFile(file) {
  if (!file) {
    return { valid: false, error: "Please upload a doctor's prescription (JPG, JPEG, PNG, or PDF)." };
  }
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  const mime = (file.type || "").toLowerCase();
  const validExt = ALLOWED_PRESCRIPTION_EXTENSIONS.includes(ext);
  const validMime = !mime || ALLOWED_PRESCRIPTION_MIME_TYPES.includes(mime);

  if (!validExt || !validMime) {
    return {
      valid: false,
      error: "Invalid file format. Only JPG, JPEG, PNG, and PDF files are accepted.",
    };
  }

  if (file.size > MAX_PRESCRIPTION_SIZE_BYTES) {
    return {
      valid: false,
      error: "File exceeds the 5 MB maximum size limit. Please select a smaller file.",
    };
  }

  return {
    valid: true,
    isImage: ext !== "pdf" && mime !== "application/pdf",
    extension: ext,
  };
}

export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => reject(new Error("Could not read selected file."));
    reader.readAsDataURL(file);
  });
}

export function savePrivatePrescription(key, payload) {
  if (!key || !payload) return;
  privatePrescriptionMemoryStore.set(key, payload);
  try {
    if (payload.dataUrl && payload.dataUrl.length < 1_500_000) {
      sessionStorage.setItem(`${PRESCRIPTION_SESSION_PREFIX}${key}`, JSON.stringify(payload));
    }
  } catch {
    // Graceful fallback if sessionStorage quota is tight; memory store still holds it for session
  }
}

export function getPrivatePrescription(key) {
  if (!key) return null;
  if (privatePrescriptionMemoryStore.has(key)) {
    return privatePrescriptionMemoryStore.get(key);
  }
  try {
    const raw = sessionStorage.getItem(`${PRESCRIPTION_SESSION_PREFIX}${key}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      privatePrescriptionMemoryStore.set(key, parsed);
      return parsed;
    }
  } catch {
    // Ignore storage parse failures
  }
  return null;
}

export function removePrivatePrescription(key) {
  if (!key) return;
  privatePrescriptionMemoryStore.delete(key);
  try {
    sessionStorage.removeItem(`${PRESCRIPTION_SESSION_PREFIX}${key}`);
  } catch {
    // Ignore storage errors
  }
}

export function formatFileSize(bytes) {
  const num = Number(bytes) || 0;
  if (num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${(num / 1024).toFixed(1)} KB`;
  return `${(num / (1024 * 1024)).toFixed(2)} MB`;
}

export function calculateBloodCharges(units = 1, chargeConfig = DEFAULT_DEMO_CHARGES) {
  const safeUnits = Math.max(1, Math.floor(Number(units) || 1));
  const processingPerUnit = Math.max(0, Number(chargeConfig.processingChargePerUnit) || 0);
  const testingPerUnit = Math.max(0, Number(chargeConfig.testingChargePerUnit) || 0);
  const serviceCharge = Math.max(0, Number(chargeConfig.serviceChargeFlat) || 0);
  const taxEnabled = Boolean(chargeConfig.taxEnabled);
  const taxPercent = taxEnabled ? Math.max(0, Number(chargeConfig.taxPercent) || 0) : 0;

  const processingCharges = processingPerUnit * safeUnits;
  const testingCharges = testingPerUnit * safeUnits;
  const serviceCharges = serviceCharge;
  const subtotal = processingCharges + testingCharges + serviceCharges;
  const taxAmount = taxEnabled && taxPercent > 0 ? Math.round((subtotal * taxPercent) / 100) : 0;
  const totalAmount = subtotal + taxAmount;

  return {
    units: safeUnits,
    quantityMl: safeUnits * UNIT_VOLUME_ML,
    processingCharges,
    testingCharges,
    serviceCharges,
    taxEnabled,
    taxPercent,
    taxAmount,
    subtotal,
    totalAmount,
  };
}

function nextSequence(storageKey, existingIdsSet, prefix) {
  let seq = 1;
  try {
    const raw = localStorage.getItem(storageKey);
    const prev = raw ? parseInt(raw, 10) : 0;
    seq = Number.isFinite(prev) && prev >= 0 ? prev + 1 : 1;
  } catch {
    seq = Math.floor(1 + Math.random() * 9000);
  }

  let candidate = `${prefix}${String(seq).padStart(6, "0")}`;
  while (existingIdsSet.has(candidate)) {
    seq += 1;
    candidate = `${prefix}${String(seq).padStart(6, "0")}`;
  }

  try {
    localStorage.setItem(storageKey, String(seq));
  } catch {
    // Ignore storage errors
  }

  return candidate;
}

export function generateUniqueBloodRequestId() {
  const year = new Date().getFullYear();
  const existing = new Set(loadBloodRequests().map((r) => r.requestId));
  return nextSequence(REQ_COUNTER_KEY, existing, `AHC-BLD-${year}-`);
}

export function generateUniquePaymentIds() {
  const year = new Date().getFullYear();
  const existingRequests = loadBloodRequests();
  const existingTxns = new Set(existingRequests.map((r) => r.transactionId).filter(Boolean));
  const existingRecs = new Set(existingRequests.map((r) => r.receiptId).filter(Boolean));

  return {
    transactionId: nextSequence(TXN_COUNTER_KEY, existingTxns, `DEMO-BLD-${year}-`),
    receiptId: nextSequence(REC_COUNTER_KEY, existingRecs, `AHC-BLD-REC-${year}-`),
  };
}

export function loadBloodRequests() {
  try {
    const raw = localStorage.getItem(BLOOD_REQUESTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getBloodRequestById(requestId) {
  if (!requestId) return null;
  return loadBloodRequests().find((r) => r.requestId === requestId) || null;
}

export function saveBloodRequest(requestRecord) {
  const existing = loadBloodRequests();
  const idx = existing.findIndex((r) => r.requestId === requestRecord.requestId);
  const next =
    idx >= 0
      ? existing.map((r, i) => (i === idx ? requestRecord : r))
      : [requestRecord, ...existing];
  try {
    localStorage.setItem(BLOOD_REQUESTS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return requestRecord;
}

export function updateBloodRequest(requestId, updater) {
  const existing = loadBloodRequests();
  let updatedRecord = null;
  const next = existing.map((r) => {
    if (r.requestId !== requestId) return r;
    updatedRecord = typeof updater === "function" ? updater(r) : { ...r, ...updater };
    return updatedRecord;
  });
  if (updatedRecord) {
    try {
      localStorage.setItem(BLOOD_REQUESTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }
  return updatedRecord;
}

export function loadCustomBloodBanks() {
  try {
    const raw = localStorage.getItem(BLOOD_BANKS_CUSTOM_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomBloodBank(bankItem) {
  const existing = loadCustomBloodBanks();
  const next = [bankItem, ...existing];
  try {
    localStorage.setItem(BLOOD_BANKS_CUSTOM_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function playBloodConfirmationChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const playTone = (freq, startOffset, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.linearRampToValueAtTime(0.14, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };
    playTone(587.33, 0, 0.16);
    playTone(880, 0.15, 0.24);
    setTimeout(() => {
      try {
        if (ctx.state !== "closed") ctx.close().catch(() => {});
      } catch {
        // Ignore cleanup errors
      }
    }, 1000);
  } catch {
    // Ignore audio context errors
  }
}
