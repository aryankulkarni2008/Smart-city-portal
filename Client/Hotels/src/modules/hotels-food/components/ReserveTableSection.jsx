import React, { useState, useMemo } from 'react';
import {
  Search,
  Building2,
  Users,
  Calendar,
  Clock,
  Phone,
  User,
  Minus,
  Plus,
  CreditCard,
  Check,
} from 'lucide-react';
import { BOOKING_HOTELS } from '../data/bookingHotels';
import {
  BOOKING_CHARGE_PER_GUEST,
  MIN_BOOKING_CHARGE,
  SEATING_PREFERENCES,
  TIME_SLOTS,
} from '../data/categories';

export default function ReserveTableSection({ onStartPayment }) {
  const [todayStr] = useState(() => new Date().toISOString().split('T')[0]);

  const [hotelFilter, setHotelFilter] = useState('');
  const [selectedHotel, setSelectedHotel] = useState(BOOKING_HOTELS[0]);
  const [seating, setSeating] = useState('AC');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayStr);
  const [guests, setGuests] = useState(2);
  const [slot, setSlot] = useState('8:00 PM');
  const [touched, setTouched] = useState({});
  const [ripplePulse, setRipplePulse] = useState({
    seating: 0,
    guests: 0,
    date: 0,
    slot: 0,
  });

  const triggerRipple = (key) => {
    setRipplePulse((prev) => ({ ...prev, [key]: prev[key] + 1 }));
  };

  const filteredHotels = useMemo(() => {
    const q = hotelFilter.trim().toLowerCase();
    if (!q) return BOOKING_HOTELS;
    return BOOKING_HOTELS.filter(
      (h) => h.name.toLowerCase().includes(q) || h.area.toLowerCase().includes(q)
    );
  }, [hotelFilter]);

  const errors = useMemo(() => {
    const errs = {};
    if (!selectedHotel) errs.hotel = 'Please select a hotel from the list.';
    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      errs.phone = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
    }
    if (!date || date < todayStr) {
      errs.date = 'Please choose today or a future reservation date.';
    }
    if (guests < 1 || guests > 20) {
      errs.guests = 'Guests count must be between 1 and 20.';
    }
    if (!slot) errs.slot = 'Please select a preferred time slot.';
    return errs;
  }, [selectedHotel, fullName, phone, date, guests, slot, todayStr]);

  const isValid = Object.keys(errors).length === 0;
  const rawCharge = guests * BOOKING_CHARGE_PER_GUEST;
  const totalAmount = Math.max(MIN_BOOKING_CHARGE, rawCharge);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ fullName: true, phone: true, date: true, guests: true, slot: true });
    if (!isValid) return;

    onStartPayment({
      hotel: selectedHotel.name,
      location: selectedHotel.area,
      seating,
      name: fullName.trim(),
      phone: phone.trim(),
      date,
      guests,
      slot,
      amount: totalAmount,
      reference: `AHN-${Date.now().toString().slice(-6)}`,
    });
  };

  return (
    <section id="reserve-table" className="bg-surface-soft px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-text-heading sm:text-3xl">
            Reserve Dining Table
          </h2>
          <p className="mt-1.5 text-sm text-text-muted sm:text-base">
            Pick a hotel, choose your seating preference, and confirm your dining table with a simulated booking charge.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          noValidate
        >
          {/* Left Column: 20-Hotel Filter List */}
          <div className="flex flex-col rounded-2xl border border-line bg-surface-white p-5 shadow-sm lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-base font-bold text-text-heading">
                <Building2 className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                Select Hotel ({BOOKING_HOTELS.length})
              </h3>
              {selectedHotel && (
                <span className="rounded-full bg-surface-pale px-2.5 py-0.5 text-xs font-semibold text-brand-dark">
                  Selected
                </span>
              )}
            </div>

            <div className="relative mt-3">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <input
                type="text"
                value={hotelFilter}
                onChange={(e) => setHotelFilter(e.target.value)}
                placeholder="Filter 20 participating hotels..."
                aria-label="Filter participating hotels"
                className="w-full rounded-xl border border-line bg-surface-veryLight py-2.5 pl-9 pr-3 text-sm text-text-heading placeholder:text-text-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
            </div>

            <div
              className="mt-4 max-h-[420px] space-y-2 overflow-y-auto pr-1"
              role="radiogroup"
              aria-label="Participating hotels"
            >
              {filteredHotels.map((hotel) => {
                const isSelected = selectedHotel?.id === hotel.id;
                return (
                  <label
                    key={hotel.id}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 transition-all ${
                      isSelected
                        ? 'border-brand-primary bg-surface-soft shadow-sm'
                        : 'border-line bg-surface-white hover:border-brand-light hover:bg-surface-veryLight'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="selectedHotel"
                        checked={isSelected}
                        onChange={() => setSelectedHotel(hotel)}
                        className="h-4 w-4 accent-brand-primary"
                      />
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            isSelected ? 'text-brand-primary' : 'text-text-heading'
                          }`}
                        >
                          {hotel.id}. {hotel.name}
                        </p>
                        <p className="text-[11px] text-text-muted">{hotel.area}</p>
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                    )}
                  </label>
                );
              })}

              {filteredHotels.length === 0 && (
                <p className="py-6 text-center text-xs text-text-muted">
                  No hotels match &ldquo;{hotelFilter}&rdquo;.
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Booking Form */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface-white p-5 shadow-sm sm:p-6 lg:col-span-7">
            <div className="space-y-5">
              {/* Selected Hotel Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-brand-light/40 bg-surface-soft px-4 py-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-dark">
                    Booking Summary · Selected Hotel
                  </span>
                  <p className="text-base font-bold text-text-heading">
                    {selectedHotel ? `${selectedHotel.name} (${selectedHotel.area})` : 'None selected'}
                  </p>
                </div>
                <span className="rounded-lg bg-surface-white px-3 py-1 text-xs font-bold text-brand-primary shadow-sm">
                  ₹{BOOKING_CHARGE_PER_GUEST} / guest (min ₹{MIN_BOOKING_CHARGE})
                </span>
              </div>

              {/* Seating Preference Radio Cards */}
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-text-heading">
                  Seating Preference
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {SEATING_PREFERENCES.map((opt) => {
                    const active = seating === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`ct-tactile-item cursor-pointer rounded-xl border p-3 ${
                          active
                            ? 'ct-active-glow bg-surface-soft ring-1 ring-brand-primary'
                            : 'border-line bg-surface-white hover:border-brand-light'
                        }`}
                      >
                        {active && ripplePulse.seating > 0 && (
                          <span
                            key={`seat-${opt.id}-${ripplePulse.seating}`}
                            className="ct-ripple-ring"
                            aria-hidden="true"
                          />
                        )}
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="seating"
                            value={opt.id}
                            checked={active}
                            onChange={() => {
                              setSeating(opt.id);
                              triggerRipple('seating');
                            }}
                            className="h-3.5 w-3.5 accent-brand-primary"
                          />
                          <span className="text-xs font-bold text-text-heading">{opt.label}</span>
                        </div>
                        <p className="mt-1 pl-5 text-[11px] text-text-muted">{opt.desc}</p>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="res-name" className="block text-xs font-bold text-text-heading">
                    Full Name <span className="text-brand-primary">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <User
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                      aria-hidden="true"
                    />
                    <input
                      id="res-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
                      placeholder="e.g. Rohan Deshmukh"
                      className="w-full rounded-xl border border-line bg-surface-white py-2.5 pl-9 pr-3 text-sm text-text-heading placeholder:text-text-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
                    />
                  </div>
                  {touched.fullName && errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-brand-primary">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="res-phone" className="block text-xs font-bold text-text-heading">
                    Phone Number (10-digit) <span className="text-brand-primary">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <Phone
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                      aria-hidden="true"
                    />
                    <input
                      id="res-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                      placeholder="98XXXXXXXX"
                      className="w-full rounded-xl border border-line bg-surface-white py-2.5 pl-9 pr-3 text-sm text-text-heading placeholder:text-text-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
                    />
                  </div>
                  {touched.phone && errors.phone && (
                    <p className="mt-1 text-xs font-medium text-brand-primary">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Date & Guests Stepper */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="res-date" className="block text-xs font-bold text-text-heading">
                    Reservation Date <span className="text-brand-primary">*</span>
                  </label>
                  <div className={`ct-tactile-item relative mt-1.5 rounded-xl ${ripplePulse.date > 0 ? 'ct-active-glow' : ''}`}>
                    {ripplePulse.date > 0 && (
                      <span
                        key={`date-${ripplePulse.date}`}
                        className="ct-ripple-ring"
                        aria-hidden="true"
                      />
                    )}
                    <Calendar
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                      aria-hidden="true"
                    />
                    <input
                      id="res-date"
                      type="date"
                      min={todayStr}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        triggerRipple('date');
                      }}
                      onBlur={() => setTouched((t) => ({ ...t, date: true }))}
                      className="w-full rounded-xl border border-line bg-surface-white py-2.5 pl-9 pr-3 text-sm text-text-heading focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
                    />
                  </div>
                  {touched.date && errors.date && (
                    <p className="mt-1 text-xs font-medium text-brand-primary">{errors.date}</p>
                  )}
                </div>

                <div>
                  <span className="block text-xs font-bold text-text-heading">
                    Guests Count (1–20) <span className="text-brand-primary">*</span>
                  </span>
                  <div
                    className={`ct-tactile-item mt-1.5 flex items-center justify-between rounded-xl border border-line bg-surface-white px-3 py-1.5 ${
                      ripplePulse.guests > 0 ? 'ct-active-glow' : ''
                    }`}
                  >
                    {ripplePulse.guests > 0 && (
                      <span
                        key={`guests-${ripplePulse.guests}`}
                        className="ct-ripple-ring"
                        aria-hidden="true"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setGuests((g) => Math.max(1, g - 1));
                        triggerRipple('guests');
                      }}
                      disabled={guests <= 1}
                      aria-label="Decrease guests"
                      className="ct-tactile-item flex h-8 w-8 items-center justify-center rounded-lg bg-surface-soft text-brand-primary hover:bg-surface-pale disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <div className="flex items-center gap-2 font-bold text-text-heading">
                      <Users className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                      <span>{guests}</span>
                      <span className="text-xs font-normal text-text-muted">
                        {guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setGuests((g) => Math.min(20, g + 1));
                        triggerRipple('guests');
                      }}
                      disabled={guests >= 20}
                      aria-label="Increase guests"
                      className="ct-tactile-item flex h-8 w-8 items-center justify-center rounded-lg bg-surface-soft text-brand-primary hover:bg-surface-pale disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Preferred Time Slot */}
              <div>
                <span className="flex items-center gap-1.5 text-xs font-bold text-text-heading">
                  <Clock className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                  Preferred Time Slot
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TIME_SLOTS.map((t) => {
                    const active = slot === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setSlot(t);
                          triggerRipple('slot');
                        }}
                        className={`ct-tactile-item rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                          active
                            ? 'ct-active-glow bg-brand-primary text-surface-white'
                            : 'border-line bg-surface-white text-text-heading hover:border-brand-primary hover:bg-surface-soft'
                        }`}
                      >
                        {active && ripplePulse.slot > 0 && (
                          <span
                            key={`slot-${t}-${ripplePulse.slot}`}
                            className="ct-ripple-ring"
                            aria-hidden="true"
                          />
                        )}
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Pay Booking Charge CTA */}
            <div className="mt-6 border-t border-line pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
                <span>
                  Charge breakdown: {guests} × ₹{BOOKING_CHARGE_PER_GUEST} = ₹{rawCharge}{' '}
                  {rawCharge < MIN_BOOKING_CHARGE && `(minimum ₹${MIN_BOOKING_CHARGE} applied)`}
                </span>
                <span className="text-sm font-extrabold text-text-heading">
                  Total: <span className="text-brand-primary">₹{totalAmount}</span>
                </span>
              </div>

              <button
                type="submit"
                disabled={!isValid}
                className="ct-shimmer-btn flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 py-3.5 text-base font-bold text-surface-white shadow-md hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-brand-primary/45 disabled:shadow-none"
              >
                <CreditCard className="h-5 w-5" aria-hidden="true" />
                Pay Booking Charge · ₹{totalAmount}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
