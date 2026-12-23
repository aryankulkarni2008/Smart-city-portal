import {
  Activity,
  ArrowLeft,
  Check,
  Clock,
  FileUp,
  FlaskConical,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  Scan,
  Search,
  Stethoscope,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { DIAGNOSTIC_CATEGORIES } from '../../../data/healthcare/diagnosticBookingData';
import {
  getTodayIsoDate,
  isPastDate,
  isValidEmail,
} from '../../../utils/appointmentBookingHelpers';
import { calculateDiagnosticBill, makeDiagnosticSlotKey } from '../../../utils/diagnosticBookingHelpers';
import { isValidIndianMobile, isValidPincode } from '../../../utils/healthcareHelpers';

const CAT_ICONS = {
  radiology: Scan,
  cardiology: HeartPulse,
  pathology: FlaskConical,
  other: Activity,
};

/**
 * Diagnostic Booking Form with searchable multi-select test catalog,
 * optional referring doctor, date/slot validation, and dynamic pricing.
 */
export default function DiagnosticBookingForm({
  center,
  initialDraft,
  bookedSlots,
  onBack,
  onSubmitToSummary,
}) {
  const [testSearch, setTestSearch] = useState('');
  const [activeCatTab, setActiveCatTab] = useState('all');

  const [form, setForm] = useState(() => ({
    patientName: initialDraft?.patientName || '',
    patientAge: initialDraft?.patientAge || '',
    patientGender: initialDraft?.patientGender || '',
    patientMobile: initialDraft?.patientMobile || '',
    patientEmail: initialDraft?.patientEmail || '',
    patientAddress: initialDraft?.patientAddress || '',
    patientCity: initialDraft?.patientCity || 'Ahilyanagar',
    patientPincode: initialDraft?.patientPincode || '',
    selectedServiceIds: initialDraft?.selectedServiceIds || [],
    referringDoctorName: initialDraft?.referringDoctorName || '',
    referringDoctorContact: initialDraft?.referringDoctorContact || '',
    referringHospital: initialDraft?.referringHospital || '',
    prescriptionFileName: initialDraft?.prescriptionFileName || '',
    appointmentDate: initialDraft?.appointmentDate || getTodayIsoDate(),
    appointmentTime: initialDraft?.appointmentTime || '',
    reason: initialDraft?.reason || '',
    specialInstructions: initialDraft?.specialInstructions || '',
    additionalNotes: initialDraft?.additionalNotes || '',
  }));

  const [errors, setErrors] = useState({});

  const offeredServices = useMemo(() => center?.offeredServices || [], [center]);

  const filteredServices = useMemo(() => {
    const q = testSearch.trim().toLowerCase();
    return offeredServices.filter((s) => {
      if (activeCatTab !== 'all' && s.category !== activeCatTab) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.categoryLabel.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [offeredServices, testSearch, activeCatTab]);

  const selectedServices = useMemo(
    () => offeredServices.filter((s) => form.selectedServiceIds.includes(s.id)),
    [offeredServices, form.selectedServiceIds]
  );

  const billPreview = useMemo(
    () => calculateDiagnosticBill(selectedServices, false),
    [selectedServices]
  );

  const handleField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const toggleService = (serviceId) => {
    setForm((prev) => {
      const exists = prev.selectedServiceIds.includes(serviceId);
      const nextIds = exists
        ? prev.selectedServiceIds.filter((id) => id !== serviceId)
        : [...prev.selectedServiceIds, serviceId];
      return { ...prev, selectedServiceIds: nextIds };
    });
    if (errors.selectedServices) {
      setErrors((prev) => ({ ...prev, selectedServices: undefined }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.patientName.trim() || form.patientName.trim().length < 2) {
      errs.patientName = 'Patient full name is required.';
    }
    const ageNum = Number(form.patientAge);
    if (!form.patientAge || !Number.isFinite(ageNum) || ageNum < 1 || ageNum > 120) {
      errs.patientAge = 'Enter a valid age between 1 and 120.';
    }
    if (!form.patientGender) {
      errs.patientGender = 'Please select gender.';
    }
    if (!isValidIndianMobile(form.patientMobile)) {
      errs.patientMobile = 'Enter a valid 10-digit Indian mobile number (starting 6–9).';
    }
    if (!isValidEmail(form.patientEmail)) {
      errs.patientEmail = 'Enter a valid email address.';
    }
    if (!form.patientAddress.trim() || form.patientAddress.trim().length < 5) {
      errs.patientAddress = 'Full residential address is required.';
    }
    if (!form.patientCity.trim()) {
      errs.patientCity = 'City is required.';
    }
    if (!isValidPincode(form.patientPincode)) {
      errs.patientPincode = 'Pincode must be exactly 6 digits.';
    }
    if (selectedServices.length === 0) {
      errs.selectedServices = 'Please select at least one diagnostic service.';
    }
    if (!form.appointmentDate || isPastDate(form.appointmentDate)) {
      errs.appointmentDate = 'Select today or a future appointment date.';
    }
    if (!form.appointmentTime) {
      errs.appointmentTime = 'Please select an available time slot.';
    } else if (
      bookedSlots.includes(
        makeDiagnosticSlotKey(center.id, form.appointmentDate, form.appointmentTime)
      )
    ) {
      errs.appointmentTime = 'This time slot is already booked. Choose another slot.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmitToSummary({
      ...form,
      center,
      selectedServices,
    });
  };

  const todayIso = getTodayIsoDate();

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors mb-5 focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
      >
        <ArrowLeft className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
        <span>Back to Diagnostic Centers</span>
      </button>

      {/* Top Selected Center Banner */}
      <div className="rounded-2xl bg-[#DC2626] text-white p-5 sm:p-6 shadow-sm mb-6">
        <span className="inline-block px-3 py-0.5 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider mb-2">
          Diagnostic Service Booking (DEMO)
        </span>
        <h1 className="text-xl sm:text-2xl font-extrabold">{center.name}</h1>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-white/90">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            {center.address}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            {center.contact}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            {center.email}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-6">
          {/* Patient Information */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[#1F2937] pb-2 border-b border-[#E5E7EB]">
              1. Patient Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="diag-patient-name" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Patient Full Name *
                </label>
                <input
                  id="diag-patient-name"
                  type="text"
                  placeholder="e.g., Priya Deshmukh"
                  value={form.patientName}
                  onChange={(e) => handleField('patientName', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                {errors.patientName && <p className="text-xs text-[#DC2626] mt-1">{errors.patientName}</p>}
              </div>

              <div>
                <label htmlFor="diag-patient-age" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Patient Age *
                </label>
                <input
                  id="diag-patient-age"
                  type="number"
                  min={1}
                  max={120}
                  placeholder="e.g., 45"
                  value={form.patientAge}
                  onChange={(e) => handleField('patientAge', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                {errors.patientAge && <p className="text-xs text-[#DC2626] mt-1">{errors.patientAge}</p>}
              </div>

              <div>
                <label htmlFor="diag-patient-gender" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Gender *
                </label>
                <select
                  id="diag-patient-gender"
                  value={form.patientGender}
                  onChange={(e) => handleField('patientGender', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors.patientGender && <p className="text-xs text-[#DC2626] mt-1">{errors.patientGender}</p>}
              </div>

              <div>
                <label htmlFor="diag-patient-mobile" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Mobile Number *
                </label>
                <input
                  id="diag-patient-mobile"
                  type="tel"
                  maxLength={10}
                  placeholder="10-digit mobile (e.g., 9822012345)"
                  value={form.patientMobile}
                  onChange={(e) => handleField('patientMobile', e.target.value.replace(/\D/g, ''))}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                {errors.patientMobile && <p className="text-xs text-[#DC2626] mt-1">{errors.patientMobile}</p>}
              </div>

              <div>
                <label htmlFor="diag-patient-email" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Email ID *
                </label>
                <input
                  id="diag-patient-email"
                  type="email"
                  placeholder="e.g., priya.d@example.com"
                  value={form.patientEmail}
                  onChange={(e) => handleField('patientEmail', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                {errors.patientEmail && <p className="text-xs text-[#DC2626] mt-1">{errors.patientEmail}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="diag-patient-address" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Full Residential Address *
                </label>
                <input
                  id="diag-patient-address"
                  type="text"
                  placeholder="Flat/House No., Street, Landmark, Area"
                  value={form.patientAddress}
                  onChange={(e) => handleField('patientAddress', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                {errors.patientAddress && <p className="text-xs text-[#DC2626] mt-1">{errors.patientAddress}</p>}
              </div>

              <div>
                <label htmlFor="diag-patient-city" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  City *
                </label>
                <input
                  id="diag-patient-city"
                  type="text"
                  placeholder="e.g., Ahilyanagar"
                  value={form.patientCity}
                  onChange={(e) => handleField('patientCity', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                {errors.patientCity && <p className="text-xs text-[#DC2626] mt-1">{errors.patientCity}</p>}
              </div>

              <div>
                <label htmlFor="diag-patient-pincode" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Pincode *
                </label>
                <input
                  id="diag-patient-pincode"
                  type="text"
                  maxLength={6}
                  placeholder="e.g., 414003"
                  value={form.patientPincode}
                  onChange={(e) => handleField('patientPincode', e.target.value.replace(/\D/g, ''))}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                {errors.patientPincode && <p className="text-xs text-[#DC2626] mt-1">{errors.patientPincode}</p>}
              </div>
            </div>
          </div>

          {/* 2. Select Diagnostic Test */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E5E7EB]">
              <h2 className="text-lg font-extrabold text-[#1F2937]">
                2. Select Diagnostic Test *
              </h2>
              <span className="text-xs font-semibold text-[#DC2626]">
                {selectedServices.length} selected • Illustrative DEMO prices
              </span>
            </div>

            {/* Search & Category Tabs */}
            <div className="space-y-3">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={testSearch}
                  onChange={(e) => setTestSearch(e.target.value)}
                  placeholder="Search diagnostic test offered at this center (e.g., MRI, 2D Echo, CBC)..."
                  aria-label="Select Diagnostic Test Search"
                  className="w-full pl-10 pr-3 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCatTab('all')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    activeCatTab === 'all'
                      ? 'bg-[#DC2626] text-white border-[#DC2626]'
                      : 'bg-white text-[#1F2937] border-[#E5E7EB] hover:bg-[#FEF2F2]'
                  }`}
                >
                  All Offered ({offeredServices.length})
                </button>
                {DIAGNOSTIC_CATEGORIES.map((cat) => {
                  const count = offeredServices.filter((s) => s.category === cat.key).length;
                  if (count === 0) return null;
                  const Icon = CAT_ICONS[cat.key] || Activity;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setActiveCatTab(cat.key)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        activeCatTab === cat.key
                          ? 'bg-[#DC2626] text-white border-[#DC2626]'
                          : 'bg-white text-[#1F2937] border-[#E5E7EB] hover:bg-[#FEF2F2]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{cat.label} ({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {errors.selectedServices && (
              <p className="text-xs text-[#DC2626] font-semibold">{errors.selectedServices}</p>
            )}

            {/* Selectable Service Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
              {filteredServices.map((srv) => {
                const isSelected = form.selectedServiceIds.includes(srv.id);
                const CatIcon = CAT_ICONS[srv.category] || Activity;

                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => toggleService(srv.id)}
                    aria-pressed={isSelected}
                    className={`text-left rounded-xl p-3.5 border transition-all flex flex-col justify-between gap-2 ${
                      isSelected
                        ? 'bg-[#FEF2F2] border-[#DC2626] ring-2 ring-[#DC2626]/25'
                        : 'bg-white border-[#E5E7EB] hover:border-[#DC2626]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-[#DC2626] border-[#DC2626] text-white'
                              : 'border-[#E5E7EB] bg-white'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#1F2937]">{srv.name}</p>
                          <p className="text-[11px] text-[#DC2626] font-semibold inline-flex items-center gap-1">
                            <CatIcon className="w-3 h-3" aria-hidden="true" />
                            {srv.categoryLabel}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-extrabold text-[#DC2626] shrink-0">
                        ₹{srv.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="text-[11px] text-[#6B7280] space-y-1 pl-7">
                      <p className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#DC2626]" aria-hidden="true" />
                        <span>Duration: {srv.duration}</span>
                      </p>
                      <p className="leading-snug">
                        <strong>Prep:</strong> {srv.preparation}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Referring Doctor (Optional) */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[#1F2937] pb-2 border-b border-[#E5E7EB] flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-[#DC2626]" aria-hidden="true" />
              <span>3. Referring Doctor Information (Optional)</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ref-doc-name" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Referring Doctor Name
                </label>
                <input
                  id="ref-doc-name"
                  type="text"
                  placeholder="e.g., Dr. S. S. Kulkarni"
                  value={form.referringDoctorName}
                  onChange={(e) => handleField('referringDoctorName', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
              </div>

              <div>
                <label htmlFor="ref-doc-contact" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Referring Doctor Contact Number
                </label>
                <input
                  id="ref-doc-contact"
                  type="tel"
                  maxLength={10}
                  placeholder="Optional 10-digit number"
                  value={form.referringDoctorContact}
                  onChange={(e) => handleField('referringDoctorContact', e.target.value.replace(/\D/g, ''))}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
              </div>

              <div>
                <label htmlFor="ref-hospital" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Referring Hospital / Clinic
                </label>
                <input
                  id="ref-hospital"
                  type="text"
                  placeholder="Optional clinic or hospital name"
                  value={form.referringHospital}
                  onChange={(e) => handleField('referringHospital', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
              </div>

              <div>
                <label htmlFor="ref-prescription" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Prescription Upload (Optional)
                </label>
                <label className="flex items-center gap-2 px-3.5 py-2.5 text-xs text-[#6B7280] border border-dashed border-[#E5E7EB] rounded-xl cursor-pointer hover:border-[#DC2626]">
                  <FileUp className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {form.prescriptionFileName || 'Attach prescription (PDF / Image)'}
                  </span>
                  <input
                    id="ref-prescription"
                    type="file"
                    accept=".pdf,image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      handleField('prescriptionFileName', file ? file.name : '');
                    }}
                  />
                </label>
              </div>
            </div>
          </div>

          {/* 4. Appointment Date, Time Slot & Additional Info */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[#1F2937] pb-2 border-b border-[#E5E7EB]">
              4. Appointment Date, Time & Notes
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="diag-appt-date" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Appointment Date *
                </label>
                <input
                  id="diag-appt-date"
                  type="date"
                  min={todayIso}
                  value={form.appointmentDate}
                  onChange={(e) => {
                    handleField('appointmentDate', e.target.value);
                    handleField('appointmentTime', '');
                  }}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                {errors.appointmentDate && <p className="text-xs text-[#DC2626] mt-1">{errors.appointmentDate}</p>}
              </div>
            </div>

            <div>
              <p className="block text-xs font-semibold text-[#1F2937] mb-2">
                Available Time Slot Selector *
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {(center.availableSlots || []).map((slot) => {
                  const key = makeDiagnosticSlotKey(center.id, form.appointmentDate, slot);
                  const isBooked = bookedSlots.includes(key);
                  const isSelected = form.appointmentTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isBooked}
                      onClick={() => handleField('appointmentTime', slot)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                        isBooked
                          ? 'bg-gray-100 text-[#6B7280] border-[#E5E7EB] line-through cursor-not-allowed'
                          : isSelected
                            ? 'bg-[#DC2626] text-white border-[#DC2626]'
                            : 'bg-white text-[#1F2937] border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2]'
                      }`}
                    >
                      {slot} {isBooked ? '(Booked)' : ''}
                    </button>
                  );
                })}
              </div>
              {errors.appointmentTime && (
                <p className="text-xs text-[#DC2626] mt-1.5">{errors.appointmentTime}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="diag-reason" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Reason for Diagnostic Test (Optional)
                </label>
                <input
                  id="diag-reason"
                  type="text"
                  placeholder="e.g., Persistent headache, annual health checkup"
                  value={form.reason}
                  onChange={(e) => handleField('reason', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
              </div>

              <div>
                <label htmlFor="diag-special" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Special Instructions (Optional)
                </label>
                <input
                  id="diag-special"
                  type="text"
                  placeholder="e.g., Wheelchair required, claustrophobia"
                  value={form.specialInstructions}
                  onChange={(e) => handleField('specialInstructions', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="diag-notes" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Additional Notes (Optional)
              </label>
              <textarea
                id="diag-notes"
                rows={2}
                placeholder="Any allergies, implants, or prior lab details..."
                value={form.additionalNotes}
                onChange={(e) => handleField('additionalNotes', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: DYNAMIC DIAGNOSTIC SERVICE CHARGES */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-5 space-y-4 lg:sticky lg:top-6">
          <h3 className="text-base font-extrabold text-[#1F2937] pb-2 border-b border-[#E5E7EB]">
            Dynamic Diagnostic Service Charges
          </h3>

          {selectedServices.length === 0 ? (
            <p className="text-xs text-[#6B7280] py-4 text-center">
              Select one or more diagnostic tests to view live charges.
            </p>
          ) : (
            <div className="space-y-2 text-xs">
              {selectedServices.map((srv) => (
                <div key={srv.id} className="flex justify-between gap-2 text-[#1F2937]">
                  <span className="font-medium">{srv.name}</span>
                  <span className="font-bold shrink-0">₹{srv.price.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          )}

          <div className="pt-3 border-t border-[#E5E7EB] space-y-1.5 text-xs">
            <div className="flex justify-between text-[#6B7280]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#1F2937]">
                ₹{billPreview.subtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between text-[#6B7280]">
              <span>Demo Tax (Default 0%)</span>
              <span>₹0</span>
            </div>
            <div className="pt-2 border-t border-[#E5E7EB] flex justify-between items-center text-sm font-extrabold text-[#1F2937]">
              <span>Total Payable</span>
              <span className="text-xl text-[#DC2626]">
                ₹{billPreview.grandTotal.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-5 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2"
          >
            Book Diagnostic Service
          </button>
        </aside>
      </form>
    </section>
  );
}
