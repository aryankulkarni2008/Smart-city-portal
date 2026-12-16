import React, { useState, useEffect } from 'react';
import { X, Upload, CheckCircle2, Store } from 'lucide-react';
import { REGISTRATION_CATEGORIES, LOCATIONS } from '../data/categories';

const AREA_OPTIONS = [...LOCATIONS.filter((l) => l !== 'All Locations'), 'Other'];

const INITIAL_FORM = {
  businessName: '',
  category: REGISTRATION_CATEGORIES[1],
  foodType: 'Veg',
  ownerName: '',
  area: 'Savedi',
  address: '',
  pincode: '',
  contact: '',
  altContact: '',
  email: '',
  hours: '',
  avgCost: '',
  specialties: '',
  capacity: '',
  fssai: '',
  gst: '',
  photoPreview: '',
  termsAccepted: false,
};

export default function BusinessRegistrationModal({ isOpen, onClose, onRegister }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateField('photoPreview', typeof reader.result === 'string' ? reader.result : '');
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const errs = {};
    if (!form.businessName.trim()) errs.businessName = 'Business / Hotel name is required.';
    if (!form.ownerName.trim()) errs.ownerName = 'Owner name is required.';
    if (!form.address.trim()) errs.address = 'Full address is required.';
    if (!/^\d{6}$/.test(form.pincode.trim())) errs.pincode = 'Enter a valid 6-digit pincode.';
    if (!/^[6-9]\d{9}$/.test(form.contact.trim())) {
      errs.contact = 'Enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (!form.hours.trim()) errs.hours = 'Opening & closing hours are required.';
    if (!form.avgCost.trim()) errs.avgCost = 'Average cost / rate is required.';
    if (!form.specialties.trim()) errs.specialties = 'Specialties / description is required.';
    if (!form.capacity.trim()) errs.capacity = 'Seating capacity / tables count is required.';
    if (!form.termsAccepted) errs.termsAccepted = 'Please accept the portal terms.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    onRegister({
      id: `reg-${Date.now()}`,
      ...form,
      createdAt: new Date().toISOString(),
    });
    setForm(INITIAL_FORM);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-text-heading/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="business-reg-title"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        noValidate
        className="my-8 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-line bg-surface-white shadow-2xl animate-popIn"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line bg-surface-soft px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-surface-white">
              <Store className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 id="business-reg-title" className="text-lg font-bold text-text-heading">
                Register Your Food Business
              </h3>
              <p className="text-xs text-text-muted">
                Ahilyanagar Smart City Hospitality Directory (Demo Registration)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration form"
            className="rounded-lg p-1.5 text-text-muted hover:bg-surface-pale hover:text-brand-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-bname" className="block text-xs font-bold text-text-heading">
                Business / Hotel Name <span className="text-brand-primary">*</span>
              </label>
              <input
                id="reg-bname"
                type="text"
                value={form.businessName}
                onChange={(e) => updateField('businessName', e.target.value)}
                placeholder="e.g. Hotel Sahyadri Pride"
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
              {errors.businessName && (
                <p className="mt-1 text-xs text-brand-primary">{errors.businessName}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-cat" className="block text-xs font-bold text-text-heading">
                Hospitality Management / Category <span className="text-brand-primary">*</span>
              </label>
              <select
                id="reg-cat"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
                className="mt-1 w-full rounded-xl border border-line bg-surface-white px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              >
                {REGISTRATION_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Food Type Choice */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-bold text-text-heading">
                Food Type Choice <span className="text-brand-primary">*</span>
              </span>
              <div className="mt-1.5 flex gap-3">
                {['Veg', 'Non-Veg', 'Both'].map((opt) => (
                  <label
                    key={opt}
                    className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition-colors ${
                      form.foodType === opt
                        ? 'border-brand-primary bg-surface-soft text-brand-primary'
                        : 'border-line text-text-heading hover:border-brand-light'
                    }`}
                  >
                    <input
                      type="radio"
                      name="regFoodType"
                      value={opt}
                      checked={form.foodType === opt}
                      onChange={() => updateField('foodType', opt)}
                      className="accent-brand-primary"
                    />
                    {opt}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="reg-owner" className="block text-xs font-bold text-text-heading">
                Owner Name <span className="text-brand-primary">*</span>
              </label>
              <input
                id="reg-owner"
                type="text"
                value={form.ownerName}
                onChange={(e) => updateField('ownerName', e.target.value)}
                placeholder="e.g. Rajesh Kulkarni"
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
              {errors.ownerName && (
                <p className="mt-1 text-xs text-brand-primary">{errors.ownerName}</p>
              )}
            </div>
          </div>

          {/* Location + Pincode + Address */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-area" className="block text-xs font-bold text-text-heading">
                Location (Area) <span className="text-brand-primary">*</span>
              </label>
              <select
                id="reg-area"
                value={form.area}
                onChange={(e) => updateField('area', e.target.value)}
                className="mt-1 w-full rounded-xl border border-line bg-surface-white px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              >
                {AREA_OPTIONS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="reg-pin" className="block text-xs font-bold text-text-heading">
                Pincode <span className="text-brand-primary">*</span>
              </label>
              <input
                id="reg-pin"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={form.pincode}
                onChange={(e) => updateField('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="414003"
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
              {errors.pincode && <p className="mt-1 text-xs text-brand-primary">{errors.pincode}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="reg-addr" className="block text-xs font-bold text-text-heading">
              Full Address <span className="text-brand-primary">*</span>
            </label>
            <textarea
              id="reg-addr"
              rows={2}
              value={form.address}
              onChange={(e) => updateField('address', e.target.value)}
              placeholder="Shop / Plot No., Road, Landmark, Ahilyanagar"
              className="mt-1 w-full rounded-xl border border-line px-3.5 py-2 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
            />
            {errors.address && <p className="mt-1 text-xs text-brand-primary">{errors.address}</p>}
          </div>

          {/* Contact + Alt + Email */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="reg-phone" className="block text-xs font-bold text-text-heading">
                Contact Number <span className="text-brand-primary">*</span>
              </label>
              <input
                id="reg-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={form.contact}
                onChange={(e) => updateField('contact', e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="98XXXXXXXX"
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
              {errors.contact && <p className="mt-1 text-xs text-brand-primary">{errors.contact}</p>}
            </div>

            <div>
              <label htmlFor="reg-alt" className="block text-xs font-bold text-text-heading">
                Alternate Number (Optional)
              </label>
              <input
                id="reg-alt"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={form.altContact}
                onChange={(e) => updateField('altContact', e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="Optional"
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-xs font-bold text-text-heading">
                Email <span className="text-brand-primary">*</span>
              </label>
              <input
                id="reg-email"
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="business@example.com"
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
              {errors.email && <p className="mt-1 text-xs text-brand-primary">{errors.email}</p>}
            </div>
          </div>

          {/* Hours, Cost, Capacity */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="reg-hours" className="block text-xs font-bold text-text-heading">
                Opening &amp; Closing Hours <span className="text-brand-primary">*</span>
              </label>
              <input
                id="reg-hours"
                type="text"
                value={form.hours}
                onChange={(e) => updateField('hours', e.target.value)}
                placeholder="e.g. 9:00 AM – 11:00 PM"
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
              {errors.hours && <p className="mt-1 text-xs text-brand-primary">{errors.hours}</p>}
            </div>

            <div>
              <label htmlFor="reg-cost" className="block text-xs font-bold text-text-heading">
                Avg Cost for Two / Rate <span className="text-brand-primary">*</span>
              </label>
              <input
                id="reg-cost"
                type="text"
                value={form.avgCost}
                onChange={(e) => updateField('avgCost', e.target.value)}
                placeholder="e.g. ₹500"
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
              {errors.avgCost && <p className="mt-1 text-xs text-brand-primary">{errors.avgCost}</p>}
            </div>

            <div>
              <label htmlFor="reg-cap" className="block text-xs font-bold text-text-heading">
                Seating Capacity / Tables <span className="text-brand-primary">*</span>
              </label>
              <input
                id="reg-cap"
                type="text"
                value={form.capacity}
                onChange={(e) => updateField('capacity', e.target.value)}
                placeholder="e.g. 48 seats / 12 tables"
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
              {errors.capacity && (
                <p className="mt-1 text-xs text-brand-primary">{errors.capacity}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="reg-spec" className="block text-xs font-bold text-text-heading">
              Specialties / Description <span className="text-brand-primary">*</span>
            </label>
            <textarea
              id="reg-spec"
              rows={2}
              value={form.specialties}
              onChange={(e) => updateField('specialties', e.target.value)}
              placeholder="Signature dishes, cuisine, amenities..."
              className="mt-1 w-full rounded-xl border border-line px-3.5 py-2 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
            />
            {errors.specialties && (
              <p className="mt-1 text-xs text-brand-primary">{errors.specialties}</p>
            )}
          </div>

          {/* FSSAI, GST, Photo Upload */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="reg-fssai" className="block text-xs font-bold text-text-heading">
                FSSAI Licence No. (Optional)
              </label>
              <input
                id="reg-fssai"
                type="text"
                value={form.fssai}
                onChange={(e) => updateField('fssai', e.target.value)}
                placeholder="14-digit FSSAI"
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
            </div>

            <div>
              <label htmlFor="reg-gst" className="block text-xs font-bold text-text-heading">
                GST Number (Optional)
              </label>
              <input
                id="reg-gst"
                type="text"
                value={form.gst}
                onChange={(e) => updateField('gst', e.target.value)}
                placeholder="27XXXXX..."
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              />
            </div>

            <div>
              <label htmlFor="reg-photo" className="block text-xs font-bold text-text-heading">
                Photo Upload (Preview only)
              </label>
              <label
                htmlFor="reg-photo"
                className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-surface-veryLight px-3 py-2.5 text-xs font-semibold text-brand-primary hover:border-brand-primary"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                {form.photoPreview ? 'Change Photo' : 'Choose Image'}
                <input
                  id="reg-photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {form.photoPreview && (
            <div className="flex items-center gap-3 rounded-xl border border-line bg-surface-veryLight p-2.5">
              <img
                src={form.photoPreview}
                alt="Selected business preview"
                className="h-14 w-20 rounded-lg object-cover"
              />
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Photo preview ready (client-side only)
              </span>
            </div>
          )}

          {/* Terms */}
          <label className="flex items-start gap-2.5 text-xs text-text-heading">
            <input
              type="checkbox"
              checked={form.termsAccepted}
              onChange={(e) => updateField('termsAccepted', e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-brand-primary"
            />
            <span>
              I confirm the above business details are accurate for listing on the Ahilyanagar Smart City Portal (demo).
            </span>
          </label>
          {errors.termsAccepted && (
            <p className="text-xs text-brand-primary">{errors.termsAccepted}</p>
          )}
        </div>

        {/* Footer with Red Register Button at the very bottom */}
        <div className="flex flex-col-reverse gap-3 border-t border-line bg-surface-veryLight px-6 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-line bg-surface-white px-5 py-2.5 text-sm font-semibold text-text-heading hover:border-brand-primary hover:bg-surface-soft"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-brand-primary px-8 py-2.5 text-sm font-bold text-surface-white shadow-md transition-colors hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-1"
          >
            Register
          </button>
        </div>
      </form>
    </div>
  );
}
