import {
  ArrowLeft,
  Award,
  Building2,
  Calendar,
  Clock,
  Mail,
  Phone,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  BOOKING_CATEGORY_LABELS,
  getTodayIsoDate,
  isPastDate,
  isValidEmail,
  makeSlotKey,
} from '../../../utils/appointmentBookingHelpers';
import { isValidIndianMobile, isValidPincode } from '../../../utils/healthcareHelpers';

/**
 * Online Appointment Registration Form for the first 4 Healthcare categories.
 */
export default function AppointmentRegistrationForm({
  category,
  facility,
  initialDoctor,
  initialFormState,
  bookedSlots,
  onBack,
  onSubmitToSummary,
}) {
  const facilityDoctors = useMemo(
    () => facility?.doctorsList || [],
    [facility]
  );

  const [selectedDoctorId, setSelectedDoctorId] = useState(
    initialFormState?.doctorId || initialDoctor?.id || facilityDoctors[0]?.id || ''
  );
  const [doctorSearchTerm, setDoctorSearchTerm] = useState('');

  const [form, setForm] = useState(() => ({
    patientName: initialFormState?.patientName || '',
    patientAge: initialFormState?.patientAge || '',
    patientGender: initialFormState?.patientGender || '',
    patientMobile: initialFormState?.patientMobile || '',
    patientEmail: initialFormState?.patientEmail || '',
    patientAddress: initialFormState?.patientAddress || '',
    patientCity: initialFormState?.patientCity || 'Ahilyanagar',
    patientPincode: initialFormState?.patientPincode || '',
    appointmentDate: initialFormState?.appointmentDate || getTodayIsoDate(),
    appointmentTime: initialFormState?.appointmentTime || '',
    reason: initialFormState?.reason || '',
    additionalInfo: initialFormState?.additionalInfo || '',
  }));

  const [errors, setErrors] = useState({});

  const filteredFacilityDoctors = useMemo(() => {
    const q = doctorSearchTerm.trim().toLowerCase();
    if (!q) return facilityDoctors;
    return facilityDoctors.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.specialization.toLowerCase().includes(q)
    );
  }, [facilityDoctors, doctorSearchTerm]);

  const selectedDoctor = useMemo(
    () =>
      facilityDoctors.find((d) => d.id === selectedDoctorId) ||
      facilityDoctors[0] ||
      initialDoctor,
    [facilityDoctors, selectedDoctorId, initialDoctor]
  );

  const todayIso = getTodayIsoDate();

  const handleDoctorChange = (newDocId) => {
    setSelectedDoctorId(newDocId);
    // Reset selected time slot when doctor changes so user picks a valid slot for that doctor
    setForm((prev) => ({ ...prev, appointmentTime: '' }));
    setErrors((prev) => ({ ...prev, doctorId: undefined, appointmentTime: undefined }));
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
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
    if (!form.appointmentDate || isPastDate(form.appointmentDate)) {
      errs.appointmentDate = 'Select today or a future appointment date.';
    }
    if (!selectedDoctor) {
      errs.doctorId = 'Please select a doctor.';
    }
    if (!form.appointmentTime) {
      errs.appointmentTime = 'Please select an available appointment time slot.';
    } else if (
      selectedDoctor &&
      bookedSlots.includes(
        makeSlotKey(selectedDoctor.id, form.appointmentDate, form.appointmentTime)
      )
    ) {
      errs.appointmentTime = 'This time slot is already booked. Please choose another slot.';
    }
    if (!form.reason.trim() || form.reason.trim().length < 3) {
      errs.reason = 'Please enter the reason for your appointment.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmitToSummary({
      ...form,
      doctorId: selectedDoctor.id,
      doctor: selectedDoctor,
      facility,
      category,
    });
  };

  return (
    <div
      className="animate-backdrop-fade"
      style={{
        background:
          'radial-gradient(circle at top center, rgba(254, 242, 242, 0.7) 0%, rgba(17, 24, 39, 0.04) 100%)',
      }}
    >
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-appt-card-enter">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors mb-5 focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
      >
        <ArrowLeft className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
        <span>Back to {BOOKING_CATEGORY_LABELS[category]}</span>
      </button>

      {/* Top Selected Context Header */}
      <div className="rounded-2xl bg-[#DC2626] text-white p-5 sm:p-6 shadow-sm mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="px-3 py-0.5 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider">
            {BOOKING_CATEGORY_LABELS[category]}
          </span>
          <span className="text-xs font-semibold text-white/90">
            Online Appointment Registration
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold">{facility?.name}</h1>
        {selectedDoctor && (
          <p className="mt-1 text-sm text-white/95">
            Selected Doctor: <strong>{selectedDoctor.name}</strong> ({selectedDoctor.specialization})
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: PATIENT REGISTRATION FORM */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-8 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-5 sm:p-6 space-y-5"
        >
          <h2 className="text-lg font-extrabold text-[#1F2937] pb-3 border-b border-[#E5E7EB]">
            Patient Registration & Appointment Details
          </h2>

          {/* Doctor Selection Filter */}
          <div className="rounded-xl bg-[#FEF2F2]/70 border border-[#DC2626]/20 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="reg-doctor-select"
                className="text-xs font-bold uppercase tracking-wider text-[#DC2626] flex items-center gap-1.5"
              >
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>Doctor Selection Filter (Associated with {facility?.name})</span>
              </label>
            </div>

            {facilityDoctors.length > 2 && (
              <input
                type="text"
                value={doctorSearchTerm}
                onChange={(e) => setDoctorSearchTerm(e.target.value)}
                placeholder="Quick filter doctor by name or specialization..."
                aria-label="Filter doctors in this hospital or clinic"
                className="w-full px-3 py-2 text-xs bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
            )}

            <select
              id="reg-doctor-select"
              value={selectedDoctor?.id || ''}
              onChange={(e) => handleDoctorChange(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-semibold bg-white text-[#1F2937] border border-[#DC2626] shadow-[0_0_0_3px_rgba(220,38,38,0.12)] rounded-xl transition-all active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            >
              {filteredFacilityDoctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.name} — {doc.specialization} (Fee: ₹{doc.consultationFee})
                </option>
              ))}
            </select>
            {errors.doctorId && (
              <p className="text-xs text-[#DC2626]">{errors.doctorId}</p>
            )}
          </div>

          {/* Patient Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="reg-patient-name" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Patient Full Name *
              </label>
              <input
                id="reg-patient-name"
                type="text"
                placeholder="e.g., Aarav Rajesh Sharma"
                value={form.patientName}
                onChange={(e) => handleFieldChange('patientName', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.patientName && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientName}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-patient-age" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Patient Age *
              </label>
              <input
                id="reg-patient-age"
                type="number"
                min={1}
                max={120}
                placeholder="e.g., 32"
                value={form.patientAge}
                onChange={(e) => handleFieldChange('patientAge', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.patientAge && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientAge}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-patient-gender" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Gender *
              </label>
              <select
                id="reg-patient-gender"
                value={form.patientGender}
                onChange={(e) => handleFieldChange('patientGender', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.patientGender && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientGender}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-patient-mobile" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Mobile Number *
              </label>
              <input
                id="reg-patient-mobile"
                type="tel"
                maxLength={10}
                placeholder="10-digit mobile (e.g., 9822012345)"
                value={form.patientMobile}
                onChange={(e) => handleFieldChange('patientMobile', e.target.value.replace(/\D/g, ''))}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.patientMobile && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientMobile}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-patient-email" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Email ID *
              </label>
              <input
                id="reg-patient-email"
                type="email"
                placeholder="e.g., aarav.sharma@example.com"
                value={form.patientEmail}
                onChange={(e) => handleFieldChange('patientEmail', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.patientEmail && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientEmail}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="reg-patient-address" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Full Residential Address *
              </label>
              <input
                id="reg-patient-address"
                type="text"
                placeholder="Flat/House No., Street, Landmark, Area"
                value={form.patientAddress}
                onChange={(e) => handleFieldChange('patientAddress', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.patientAddress && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientAddress}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-patient-city" className="block text-xs font-semibold text-[#1F2937] mb-1">
                City *
              </label>
              <input
                id="reg-patient-city"
                type="text"
                placeholder="e.g., Ahilyanagar"
                value={form.patientCity}
                onChange={(e) => handleFieldChange('patientCity', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.patientCity && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientCity}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-patient-pincode" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Pincode *
              </label>
              <input
                id="reg-patient-pincode"
                type="text"
                maxLength={6}
                placeholder="e.g., 414003"
                value={form.patientPincode}
                onChange={(e) => handleFieldChange('patientPincode', e.target.value.replace(/\D/g, ''))}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.patientPincode && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientPincode}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-appt-date" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Appointment Date *
              </label>
              <input
                id="reg-appt-date"
                type="date"
                min={todayIso}
                value={form.appointmentDate}
                onChange={(e) => {
                  handleFieldChange('appointmentDate', e.target.value);
                  handleFieldChange('appointmentTime', '');
                }}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.appointmentDate && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.appointmentDate}</p>
              )}
            </div>
          </div>

          {/* Preferred Appointment Time Slots */}
          <div>
            <p className="block text-xs font-semibold text-[#1F2937] mb-2">
              Preferred Appointment Time * (Slots for {selectedDoctor?.name})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {(selectedDoctor?.timeSlots || []).map((slot) => {
                const slotKey = makeSlotKey(
                  selectedDoctor.id,
                  form.appointmentDate,
                  slot
                );
                const isBooked = bookedSlots.includes(slotKey);
                const isSelected = form.appointmentTime === slot;

                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isBooked}
                    onClick={() => handleFieldChange('appointmentTime', slot)}
                    className={`relative px-3 py-2.5 rounded-xl text-xs font-semibold border text-center transition-all duration-150 ${
                      isBooked
                        ? 'bg-gray-100 text-[#6B7280] border-[#E5E7EB] line-through cursor-not-allowed'
                        : isSelected
                          ? 'bg-[#DC2626] text-white border-[#DC2626] shadow-[0_0_0_3px_rgba(220,38,38,0.2)] scale-[0.99] active:scale-[0.97]'
                          : 'bg-white text-[#1F2937] border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] active:scale-[0.97]'
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-xl border-2 border-[#FEE2E2] animate-slot-radar pointer-events-none"
                      />
                    )}
                    <span className="relative z-10">
                      {slot} {isBooked ? '(Booked)' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.appointmentTime && (
              <p className="text-xs text-[#DC2626] mt-1.5">{errors.appointmentTime}</p>
            )}
          </div>

          {/* Reason & Optional Notes */}
          <div className="space-y-4">
            <div>
              <label htmlFor="reg-reason" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Reason for Appointment *
              </label>
              <input
                id="reg-reason"
                type="text"
                placeholder="e.g., Persistent headache, routine checkup, toothache, vision check..."
                value={form.reason}
                onChange={(e) => handleFieldChange('reason', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.reason && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.reason}</p>
              )}
            </div>

            <div>
              <label htmlFor="reg-additional" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Additional Medical Information (Optional)
              </label>
              <textarea
                id="reg-additional"
                rows={3}
                placeholder="Allergies, current medications, or previous medical history..."
                value={form.additionalInfo}
                onChange={(e) => handleFieldChange('additionalInfo', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
            </div>
          </div>

          {/* Bottom Fee + Book Appointment */}
          <div className="pt-4 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#6B7280]">Selected Doctor Consultation Fee</p>
              <p className="text-2xl font-extrabold text-[#DC2626]">
                ₹{selectedDoctor?.consultationFee || 0}
              </p>
            </div>
            <button
              type="submit"
              className="btn-vertical-shimmer px-7 py-3 rounded-xl text-sm font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] active:scale-[0.97] transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2"
            >
              Book Appointment
            </button>
          </div>
        </form>

        {/* RIGHT: LIVE SELECTED DOCTOR CARD */}
        {selectedDoctor && (
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-5 space-y-4 lg:sticky lg:top-6">
            <div className="flex items-center gap-3 pb-3 border-b border-[#E5E7EB]">
              <img
                src={selectedDoctor.image}
                alt={selectedDoctor.name}
                className="w-14 h-14 rounded-xl object-cover border border-[#E5E7EB] shrink-0"
              />
              <div>
                <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FEF2F2] text-[#DC2626]">
                  {selectedDoctor.specialization}
                </span>
                <h3 className="text-base font-extrabold text-[#1F2937] mt-0.5">
                  {selectedDoctor.name}
                </h3>
                <p className="text-xs text-[#6B7280]">{selectedDoctor.qualification}</p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-[#1F2937]">
              <p className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Experience:</strong> {selectedDoctor.experience}
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Building2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Hospital/Clinic:</strong> {selectedDoctor.hospitalName}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                <span>{selectedDoctor.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                <span className="truncate">{selectedDoctor.email}</span>
              </p>
              <p className="flex items-start gap-2">
                <Calendar className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Available Days:</strong> {selectedDoctor.availableDays.join(', ')}
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Slots:</strong> {selectedDoctor.timeSlots.length} daily slots
                </span>
              </p>
            </div>

            <div className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/20 p-3.5 flex items-center justify-between">
              <span className="text-xs font-bold text-[#1F2937] flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                Consultation Fee
              </span>
              <span className="text-xl font-extrabold text-[#DC2626]">
                ₹{selectedDoctor.consultationFee}
              </span>
            </div>
          </aside>
        )}
      </div>
      </section>
    </div>
  );
}
