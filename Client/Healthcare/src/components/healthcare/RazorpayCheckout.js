import { CONSULTATION_FEE } from '../../utils/healthcareHelpers';

const RAZORPAY_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';

/**
 * Loads Razorpay Checkout script once. Resolves true on success, false on failure.
 */
export function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve(false);
      return;
    }
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existing = document.querySelector(`script[src="${RAZORPAY_SCRIPT_URL}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(Boolean(window.Razorpay)));
      existing.addEventListener('error', () => resolve(false));
      return;
    }

    const script = document.createElement('script');
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

/**
 * Opens Razorpay Checkout in test mode.
 *
 * PRODUCTION NOTE:
 * For production, an order must be created on the backend (Razorpay Orders API),
 * passed as `order_id`, and the payment signature verified server-side
 * (`razorpay_order_id`, `razorpay_payment_id`, `razorpay_signature`).
 * This prototype uses test-mode Checkout without an `order_id`; the future
 * Node/Express backend will add order creation and signature verification.
 */
export async function openRazorpay({
  patientName,
  mobile,
  sundayDateLabel,
  slotLabel,
  onSuccess,
  onFailure,
  onDismiss,
}) {
  const key = import.meta.env.VITE_RAZORPAY_KEY_ID;
  if (!key) {
    onFailure?.('VITE_RAZORPAY_KEY_ID is not configured.');
    return;
  }

  const loaded = await loadRazorpayScript();
  if (!loaded || !window.Razorpay) {
    onFailure?.('Unable to load Razorpay Checkout script.');
    return;
  }

  const options = {
    key,
    amount: CONSULTATION_FEE * 100, // paise
    currency: 'INR',
    name: 'Ahilyanagar Smart City Healthcare',
    description: 'Consultation: Dr. Ananya Kulkarni (Neurology) – Sunday OPD',
    prefill: {
      name: patientName,
      contact: mobile,
    },
    notes: {
      doctor: 'Dr. Ananya Kulkarni (Neurology)',
      sunday_date: sundayDateLabel,
      slot: slotLabel,
    },
    theme: {
      color: '#DC2626',
    },
    modal: {
      ondismiss: () => {
        onDismiss?.();
      },
    },
    handler: (response) => {
      onSuccess?.(response.razorpay_payment_id);
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.on('payment.failed', (response) => {
    const reason =
      response?.error?.description || 'Payment failed. Please try again.';
    onFailure?.(reason);
  });
  rzp.open();
}
