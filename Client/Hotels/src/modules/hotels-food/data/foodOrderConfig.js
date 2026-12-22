export const FOOD_ORDER_CONFIG = {
  defaultGstPercent: 5,
  demoPin: '1234',
  paymentSessionSeconds: 120,
  gstDemoNotice:
    'Demo Estimate: Illustrative 5% GST rate applied for college demonstration only; actual tax rates vary by restaurant and item category.',
};

export const FOOD_FILTER_TABS = [
  {
    id: 'veg',
    label: 'Veg',
    description: 'Pure vegetarian breakfast, starters, main course, breads, rice & veg thalis',
  },
  {
    id: 'non-veg',
    label: 'Non-Veg',
    description: 'Egg, chicken & mutton breakfast, starters, curries, biryani & special thalis',
  },
  {
    id: 'beverages-desserts',
    label: 'Cold Beverages & Desserts',
    description: 'Lassi, traditional coolers, cold coffee, milkshakes, ice creams & cold desserts',
  },
];

export function buildCartEntryKey(itemId, variant) {
  return `${itemId}::${variant?.id || 'default'}`;
}

export function formatInr(amount) {
  const numeric = Number(amount || 0);
  if (!Number.isFinite(numeric)) return '₹0';
  const isWhole = Math.abs(numeric - Math.round(numeric)) < 0.005;
  return `₹${numeric.toLocaleString('en-IN', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function calculateOrderTotals(cartItems, gstPercent = FOOD_ORDER_CONFIG.defaultGstPercent) {
  const safeItems = Array.isArray(cartItems) ? cartItems : [];
  const itemCount = safeItems.length;
  const totalQuantity = safeItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const subtotal = Number(
    safeItems
      .reduce((sum, item) => sum + Number(item.unitPrice || 0) * Number(item.quantity || 0), 0)
      .toFixed(2)
  );
  const safeGstPercent = Number.isFinite(Number(gstPercent))
    ? Math.max(0, Number(gstPercent))
    : FOOD_ORDER_CONFIG.defaultGstPercent;
  const gstAmount = Number(((subtotal * safeGstPercent) / 100).toFixed(2));
  const grandTotal = Number((subtotal + gstAmount).toFixed(2));

  return {
    itemCount,
    totalQuantity,
    subtotal,
    gstPercent: safeGstPercent,
    gstAmount,
    grandTotal,
  };
}

export function generateFoodOrderId() {
  const randomPart = Math.floor(100000 + Math.random() * 900000);
  return `AHN-ORD-${randomPart}`;
}

export function generateFoodTransactionId() {
  const timePart = Date.now().toString().slice(-6);
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `TXN-FD-${timePart}${randomPart}`;
}

export function formatCountdownMMSS(totalSeconds) {
  const clamped = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatPaymentDateTime(dateInput = new Date()) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}
