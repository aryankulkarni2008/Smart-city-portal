// Pure helper functions for Temple Donation demo validation, formatting, and non-sensitive local persistence.
// IMPORTANT: Never stores bank account numbers, IFSC codes, PINs, OTPs, passwords, or secret keys.

const STORAGE_KEY = "ahilyanagar_tourism_demo_donations_v1";

export function formatInrAmount(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return "₹0";
  const hasDecimals = Math.round(num * 100) % 100 !== 0;
  return `₹${num.toLocaleString("en-IN", {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

export function formatCountdownMMSS(totalSeconds) {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = String(Math.floor(clamped / 60)).padStart(2, "0");
  const secs = String(clamped % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export function validateDonorForm(values) {
  const errors = {};

  const fullName = String(values.fullName || "").trim();
  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < 2) {
    errors.fullName = "Please enter at least 2 characters for full name.";
  } else if (!/\p{L}/u.test(fullName)) {
    errors.fullName = "Please enter a valid donor name.";
  }

  const rawAge = String(values.age || "").trim();
  const numericAge = Number(rawAge);
  if (!rawAge) {
    errors.age = "Age is required.";
  } else if (!Number.isInteger(numericAge) || numericAge <= 0 || numericAge > 120) {
    errors.age = "Please enter a valid age between 1 and 120.";
  }

  const address = String(values.address || "").trim();
  if (!address) {
    errors.address = "Residential address is required.";
  } else if (address.length < 5) {
    errors.address = "Please enter your complete residential address (at least 5 characters).";
  }

  const rawAmount = String(values.amount || "").trim();
  const numericAmount = Number(rawAmount);
  if (!rawAmount) {
    errors.amount = "Donation amount is required.";
  } else if (!/^\d+(\.\d{1,2})?$/.test(rawAmount) || !Number.isFinite(numericAmount) || numericAmount <= 0) {
    errors.amount = "Please enter a valid donation amount greater than ₹0.";
  } else if (numericAmount > 10000000) {
    errors.amount = "For this demo, please enter an amount up to ₹1,00,00,000.";
  }

  const email = String(values.email || "").trim();
  if (!email) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Please enter a valid email address (e.g., devotee@example.com).";
  }

  const phone = String(values.phone || "").trim();
  if (!phone) {
    errors.phone = "Mobile number is required.";
  } else if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number starting with 6–9.";
  }

  return errors;
}

export function generateDemoTransactionId() {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  const timeFrag = String(Date.now()).slice(-4);
  return `TXN-DEMO-${year}-${rand}${timeFrag}`;
}

export function formatReceiptNumber(sequenceNumber) {
  const year = new Date().getFullYear();
  return `DEMO-TEMP-${year}-${String(sequenceNumber).padStart(6, "0")}`;
}

export function getEmptyPersistedState() {
  return {
    receiptSequence: 0,
    draftByTemple: {},
    activeSession: null,
    completedTransactions: [],
  };
}

export function loadPersistedDonationState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getEmptyPersistedState();
    const parsed = JSON.parse(raw);
    return {
      receiptSequence: Number.isInteger(parsed?.receiptSequence) ? parsed.receiptSequence : 0,
      draftByTemple:
        parsed?.draftByTemple && typeof parsed.draftByTemple === "object"
          ? parsed.draftByTemple
          : {},
      activeSession: parsed?.activeSession || null,
      completedTransactions: Array.isArray(parsed?.completedTransactions)
        ? parsed.completedTransactions
        : [],
    };
  } catch {
    return getEmptyPersistedState();
  }
}

export function savePersistedDonationState(state) {
  try {
    // Whitelist only non-sensitive demo fields before persisting
    const safeState = {
      receiptSequence: state.receiptSequence || 0,
      draftByTemple: state.draftByTemple || {},
      activeSession: state.activeSession
        ? {
            templeSlug: state.activeSession.templeSlug,
            templeName: state.activeSession.templeName,
            templeAddress: state.activeSession.templeAddress,
            donor: state.activeSession.donor,
            paymentMethodId: state.activeSession.paymentMethodId || "",
            paymentMethodLabel: state.activeSession.paymentMethodLabel || "",
            demoRef: state.activeSession.demoRef,
            sessionStartedAt: state.activeSession.sessionStartedAt,
            sessionExpiresAt: state.activeSession.sessionExpiresAt,
            status: state.activeSession.status,
          }
        : null,
      completedTransactions: (state.completedTransactions || []).slice(0, 25),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(safeState));
  } catch {
    // Ignore storage quota / private mode issues
  }
}
