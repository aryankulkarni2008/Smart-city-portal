import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CreditCard,
  Info,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  User,
} from 'lucide-react';
import { findOrderingHotel } from '../data/orderingHotels';
import {
  FOOD_ORDER_CONFIG,
  calculateOrderTotals,
  formatInr,
} from '../data/foodOrderConfig';
import { useFoodOrder } from '../context/useFoodOrder';

function validateCustomerForm(values) {
  const errs = {};
  const fullName = String(values.fullName || '').trim();
  const address = String(values.address || '').trim();
  const pincode = String(values.pincode || '').trim();
  const phone = String(values.phone || '').trim();
  const email = String(values.email || '').trim();

  if (!fullName || fullName.length < 2) {
    errs.fullName = 'Full name cannot be empty (enter at least 2 characters).';
  }
  if (!address || address.length < 5) {
    errs.address = 'Full delivery address is mandatory (include house/street and area).';
  }
  if (!/^[1-9]\d{5}$/.test(pincode)) {
    errs.pincode = 'Enter a valid 6-digit Indian pincode (e.g., 414001).';
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    errs.phone = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errs.email = 'Enter a valid email address (e.g., citizen@example.com).';
  }
  return errs;
}

export default function CheckoutPage() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const {
    getCartItems,
    setItemQuantity,
    getCustomerDetails,
    saveCustomerDetails,
    startPaymentSession,
  } = useFoodOrder();

  const hotel = useMemo(() => findOrderingHotel(hotelId), [hotelId]);
  const cartItems = getCartItems(hotel?.id);

  const [gstPercent, setGstPercent] = useState(FOOD_ORDER_CONFIG.defaultGstPercent);
  const [formValues, setFormValues] = useState(() => getCustomerDetails(hotel?.id));
  const [touched, setTouched] = useState({});

  const totals = useMemo(
    () => calculateOrderTotals(cartItems, gstPercent),
    [cartItems, gstPercent]
  );

  const errors = useMemo(() => validateCustomerForm(formValues), [formValues]);

  if (!hotel) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-line bg-surface-white p-8 shadow-sm space-y-4">
          <h1 className="text-2xl font-extrabold text-text-heading">Hotel Not Found</h1>
          <Link
            to="/hotels-food/hotels"
            className="hf-btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Browse Hotels
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-line bg-surface-white p-8 shadow-sm space-y-4">
          <ShoppingBag className="mx-auto h-10 w-10 text-brand-primary" aria-hidden="true" />
          <h1 className="text-2xl font-extrabold text-text-heading">Your Order Cart is Empty</h1>
          <p className="text-sm text-text-muted">
            Empty orders cannot proceed to checkout. Please select at least one food item from{' '}
            <strong className="text-text-heading">{hotel.name}</strong>.
          </p>
          <Link
            to={`/hotels-food/order/${hotel.id}`}
            className="hf-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Food Menu
          </Link>
        </div>
      </div>
    );
  }

  const updateField = (field, val) => {
    const next = { ...formValues, [field]: val };
    setFormValues(next);
    saveCustomerDetails(hotel.id, next);
  };

  const handlePayBill = (e) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      address: true,
      pincode: true,
      phone: true,
      email: true,
    });
    if (Object.keys(errors).length > 0) return;

    const cleanedCustomer = {
      fullName: formValues.fullName.trim(),
      address: formValues.address.trim(),
      pincode: formValues.pincode.trim(),
      phone: formValues.phone.trim(),
      email: formValues.email.trim(),
    };
    const session = startPaymentSession(hotel, cartItems, cleanedCustomer, gstPercent);
    if (session) {
      navigate(`/hotels-food/order/${hotel.id}/payment`);
    }
  };

  return (
    <div className="min-h-screen bg-surface-veryLight px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/hotels-food/order/${hotel.id}`}
            className="hf-btn-text inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to {hotel.name} Menu
          </Link>

          <span className="rounded-full bg-surface-pale px-3 py-1 text-xs font-bold text-brand-dark">
            Step 2 of 3 · Customer Details &amp; Bill Summary
          </span>
        </div>

        <form onSubmit={handlePayBill} noValidate className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Customer Details Form */}
          <section className="rounded-2xl border border-line bg-surface-white p-6 shadow-sm sm:p-8 lg:col-span-7 space-y-5">
            <div>
              <span className="inline-block rounded-full bg-surface-soft px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-dark">
                Delivery Information
              </span>
              <h1 className="mt-2 text-2xl font-extrabold text-text-heading">
                Customer Details &amp; Order Confirmation
              </h1>
              <p className="mt-1 text-xs text-text-muted sm:text-sm">
                Provide delivery details for your order from{' '}
                <strong className="text-text-heading">{hotel.name}</strong>.
              </p>
            </div>

            {/* Full Name */}
            <div>
              <label htmlFor="cust-fullname" className="block text-xs font-bold text-text-heading">
                Full Name <span className="text-brand-primary">*</span>
              </label>
              <div className="relative mt-1.5">
                <User
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                  aria-hidden="true"
                />
                <input
                  id="cust-fullname"
                  type="text"
                  value={formValues.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
                  placeholder="Enter your full name (e.g., Rohan Deshmukh)"
                  aria-invalid={Boolean(touched.fullName && errors.fullName)}
                  className={`w-full rounded-xl border bg-surface-white py-3 pl-10 pr-4 text-sm text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25 ${
                    touched.fullName && errors.fullName ? 'border-brand-primary bg-surface-soft' : 'border-line'
                  }`}
                />
              </div>
              {touched.fullName && errors.fullName && (
                <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-brand-primary" role="alert">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Full Delivery Address */}
            <div>
              <label htmlFor="cust-address" className="block text-xs font-bold text-text-heading">
                Full Delivery Address <span className="text-brand-primary">*</span>
              </label>
              <div className="relative mt-1.5">
                <MapPin
                  className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-text-muted"
                  aria-hidden="true"
                />
                <textarea
                  id="cust-address"
                  rows={3}
                  value={formValues.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, address: true }))}
                  placeholder="Flat / House No., Building, Road, Landmark, Area, Ahilyanagar"
                  aria-invalid={Boolean(touched.address && errors.address)}
                  className={`w-full rounded-xl border bg-surface-white py-2.5 pl-10 pr-4 text-sm text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25 ${
                    touched.address && errors.address ? 'border-brand-primary bg-surface-soft' : 'border-line'
                  }`}
                />
              </div>
              {touched.address && errors.address && (
                <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-brand-primary" role="alert">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.address}
                </p>
              )}
            </div>

            {/* Pincode & Phone */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cust-pincode" className="block text-xs font-bold text-text-heading">
                  Pincode <span className="text-brand-primary">*</span>
                </label>
                <input
                  id="cust-pincode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={formValues.pincode}
                  onChange={(e) =>
                    updateField('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))
                  }
                  onBlur={() => setTouched((t) => ({ ...t, pincode: true }))}
                  placeholder="6-digit pincode (e.g., 414001)"
                  aria-invalid={Boolean(touched.pincode && errors.pincode)}
                  className={`mt-1.5 w-full rounded-xl border bg-surface-white px-4 py-3 text-sm text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25 ${
                    touched.pincode && errors.pincode ? 'border-brand-primary bg-surface-soft' : 'border-line'
                  }`}
                />
                {touched.pincode && errors.pincode && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-brand-primary" role="alert">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.pincode}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="cust-phone" className="block text-xs font-bold text-text-heading">
                  Phone Number <span className="text-brand-primary">*</span>
                </label>
                <div className="relative mt-1.5">
                  <Phone
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="cust-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={formValues.phone}
                    onChange={(e) =>
                      updateField('phone', e.target.value.replace(/\D/g, '').slice(0, 10))
                    }
                    onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                    placeholder="10-digit mobile (e.g., 9876543210)"
                    aria-invalid={Boolean(touched.phone && errors.phone)}
                    className={`w-full rounded-xl border bg-surface-white py-3 pl-10 pr-4 text-sm text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25 ${
                      touched.phone && errors.phone ? 'border-brand-primary bg-surface-soft' : 'border-line'
                    }`}
                  />
                </div>
                {touched.phone && errors.phone && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-brand-primary" role="alert">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Email ID */}
            <div>
              <label htmlFor="cust-email" className="block text-xs font-bold text-text-heading">
                Email ID <span className="text-brand-primary">*</span>
              </label>
              <div className="relative mt-1.5">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                  aria-hidden="true"
                />
                <input
                  id="cust-email"
                  type="email"
                  value={formValues.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                  placeholder="Enter your email ID (e.g., rohan@example.com)"
                  aria-invalid={Boolean(touched.email && errors.email)}
                  className={`w-full rounded-xl border bg-surface-white py-3 pl-10 pr-4 text-sm text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25 ${
                    touched.email && errors.email ? 'border-brand-primary bg-surface-soft' : 'border-line'
                  }`}
                />
              </div>
              {touched.email && errors.email && (
                <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-brand-primary" role="alert">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.email}
                </p>
              )}
            </div>
          </section>

          {/* Right: Order Summary */}
          <aside className="rounded-2xl border border-line bg-surface-white p-6 shadow-sm sm:p-7 lg:col-span-5 flex flex-col justify-between space-y-5 h-fit">
            <div className="space-y-4">
              <div className="border-b border-line pb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                  Order Summary
                </span>
                <h2 className="mt-1 text-xl font-extrabold text-text-heading">
                  {hotel.name}
                </h2>
                <p className="mt-0.5 text-xs text-text-muted">{hotel.address}</p>
              </div>

              {/* Selected Items List */}
              <div className="max-h-[340px] space-y-3 overflow-y-auto pr-1">
                {cartItems.map((entry) => {
                  const lineTotal = Number(entry.unitPrice) * Number(entry.quantity);
                  return (
                    <div
                      key={entry.entryKey}
                      className="flex items-start justify-between gap-3 rounded-xl border border-line bg-surface-veryLight p-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-text-heading sm:text-sm">
                          {entry.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-text-muted">
                          {formatInr(entry.unitPrice)} × {entry.quantity}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="inline-flex items-center rounded-lg border border-line bg-surface-white px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              setItemQuantity(
                                hotel.id,
                                {
                                  id: entry.itemId,
                                  name: entry.baseName || entry.name,
                                  price: entry.unitPrice,
                                  dietType: entry.dietType,
                                  isVeg: entry.isVeg,
                                  thumbnailKey: entry.thumbnailKey,
                                },
                                entry.variantId === 'default'
                                  ? null
                                  : {
                                      id: entry.variantId,
                                      label: entry.variantLabel,
                                      price: entry.unitPrice,
                                      cartLabel: entry.name,
                                    },
                                entry.quantity - 1
                              )
                            }
                            aria-label={`Decrease quantity of ${entry.name}`}
                            className="ct-tactile-item p-1 text-brand-primary hover:bg-surface-soft rounded"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-1.5 text-xs font-bold text-text-heading tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setItemQuantity(
                                hotel.id,
                                {
                                  id: entry.itemId,
                                  name: entry.baseName || entry.name,
                                  price: entry.unitPrice,
                                  dietType: entry.dietType,
                                  isVeg: entry.isVeg,
                                  thumbnailKey: entry.thumbnailKey,
                                },
                                entry.variantId === 'default'
                                  ? null
                                  : {
                                      id: entry.variantId,
                                      label: entry.variantLabel,
                                      price: entry.unitPrice,
                                      cartLabel: entry.name,
                                    },
                                entry.quantity + 1
                              )
                            }
                            aria-label={`Increase quantity of ${entry.name}`}
                            className="ct-tactile-item p-1 text-brand-primary hover:bg-surface-soft rounded"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="min-w-[56px] text-right text-xs font-extrabold text-text-heading tabular-nums sm:text-sm">
                          {formatInr(lineTotal)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Totals & Configurable Demo GST */}
              <div className="space-y-2.5 rounded-xl border border-line bg-surface-soft p-4 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">
                    Subtotal ({totals.itemCount} items, {totals.totalQuantity} qty)
                  </span>
                  <span className="font-bold text-text-heading tabular-nums">
                    {formatInr(totals.subtotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <label htmlFor="demo-gst-rate" className="text-text-muted">
                      GST ({gstPercent}% · Demo Estimate)
                    </label>
                    <select
                      id="demo-gst-rate"
                      aria-label="Configurable Demo GST Percentage"
                      value={gstPercent}
                      onChange={(e) => setGstPercent(Number(e.target.value))}
                      className="rounded-lg border border-line bg-surface-white px-2 py-0.5 text-[11px] font-bold text-text-heading"
                    >
                      <option value={5}>5% (Default)</option>
                      <option value={12}>12%</option>
                      <option value={18}>18%</option>
                    </select>
                  </div>
                  <span className="font-bold text-text-heading tabular-nums">
                    {formatInr(totals.gstAmount)}
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-brand-light/40 pt-2.5 text-base font-extrabold">
                  <span className="text-text-heading">Grand Total</span>
                  <span className="text-xl text-brand-primary tabular-nums" data-testid="checkout-grand-total">
                    {formatInr(totals.grandTotal)}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                <span>{FOOD_ORDER_CONFIG.gstDemoNotice}</span>
              </div>
            </div>

            <button
              type="submit"
              className="hf-btn-primary ct-shimmer-btn ct-tactile-item flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-extrabold shadow-md"
            >
              <CreditCard className="h-5 w-5" aria-hidden="true" />
              <span>Pay Bill · {formatInr(totals.grandTotal)}</span>
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
