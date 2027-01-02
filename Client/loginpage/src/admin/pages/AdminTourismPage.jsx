import { useState } from 'react';
import { ArrowRight, Hash, Landmark, Mail, MapPin } from 'lucide-react';
import AdminFormField from '../components/AdminFormField.jsx';
import AdminRegistrationModal from '../components/AdminRegistrationModal.jsx';
import AdminSubmitButton from '../components/AdminSubmitButton.jsx';
import { useAdmin } from '../context/useAdmin.js';
import { TOURISM_TEMPLE_POSTER } from '../data/adminCatalog.js';
import { submitAdminRegistration } from '../services/adminApi.js';
import {
  validateBankAccountField,
  validateEmailField,
  validateIfscField,
  validateRequired,
} from '../utils/adminValidators.js';

const INITIAL_TEMPLE = {
  templeName: '',
  areaLocation: '',
  email: '',
  bankAccountNumber: '',
  ifscCode: '',
};

export default function AdminTourismPage() {
  const { refreshNotifications } = useAdmin();
  const [modalOpen, setModalOpen] = useState(false);
  const [idempotencyKey, setIdempotencyKey] = useState('');
  const [form, setForm] = useState(INITIAL_TEMPLE);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState(null);

  const openModal = () => {
    setModalOpen(true);
    setIdempotencyKey(crypto.randomUUID());
    setForm(INITIAL_TEMPLE);
    setErrors({});
    setSubmitError('');
    setSubmittedRequest(null);
  };

  const closeModal = () => {
    setModalOpen(false);
    setErrors({});
    setSubmitError('');
    setSubmittedRequest(null);
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    const nextValue =
      name === 'bankAccountNumber'
        ? value.replace(/\D/g, '').slice(0, 18)
        : name === 'ifscCode'
          ? value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 11)
          : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));
    setSubmitError('');
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = {
      templeName: validateRequired(form.templeName, 'Temple name'),
      areaLocation: validateRequired(form.areaLocation, 'Area / Location'),
      email: validateEmailField(form.email),
      bankAccountNumber: validateBankAccountField(form.bankAccountNumber),
      ifscCode: validateIfscField(form.ifscCode),
    };
    const filtered = Object.fromEntries(Object.entries(nextErrors).filter(([, v]) => v));
    setErrors(filtered);
    if (Object.keys(filtered).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const response = await submitAdminRegistration({
        category: 'Tourism',
        idempotencyKey,
        ...form,
      });
      setSubmittedRequest(response.request);
      refreshNotifications();
    } catch (err) {
      if (err.errors && Object.keys(err.errors).length > 0) {
        setErrors((prev) => ({ ...prev, ...err.errors }));
      }
      setSubmitError(err.message || 'Unable to submit temple registration.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="group overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-md">
        <div className="relative h-72 w-full overflow-hidden bg-[#FEF2F2] sm:h-96 lg:h-[440px]">
          <img
            src={TOURISM_TEMPLE_POSTER.image}
            alt="Shri Vishal Ganpati Mandir, Ahilyanagar"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1F2937]/85 via-[#1F2937]/35 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <span className="inline-flex items-center rounded-full bg-[#DC2626] px-3.5 py-1 text-xs font-bold tracking-wider text-white uppercase shadow-xs">
              Ahilyanagar Heritage &amp; Spiritual Registry
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {TOURISM_TEMPLE_POSTER.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              {TOURISM_TEMPLE_POSTER.description}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E5E7EB] bg-white p-6 sm:flex-row sm:items-center sm:px-10">
          <div>
            <h2 className="text-base font-bold text-[#1F2937]">
              Official Temple Trust Onboarding
            </h2>
            <p className="mt-0.5 text-sm text-[#6B7280]">
              Submit temple trust details, location, official email, and verified banking credentials for portal approval.
            </p>
          </div>

          <button
            type="button"
            onClick={openModal}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-7 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2"
          >
            <span>{TOURISM_TEMPLE_POSTER.actionLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <AdminRegistrationModal
        isOpen={modalOpen}
        onClose={closeModal}
        title="Temple Registration Form"
        subtitle="Register an Ahilyanagar temple or spiritual trust into the official Tourism & Temple Directory."
        selectedCategory="Tourism & Temple Directory"
        iconKey="landmark"
        submitError={submitError}
        submittedRequest={submittedRequest}
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <AdminFormField
            id="tm-name"
            name="templeName"
            label="Temple Name"
            icon={Landmark}
            placeholder="Enter temple name"
            value={form.templeName}
            onChange={handleFieldChange}
            error={errors.templeName}
          />

          <AdminFormField
            id="tm-location"
            name="areaLocation"
            label="Area / Location"
            icon={MapPin}
            placeholder="Enter temple area or location"
            value={form.areaLocation}
            onChange={handleFieldChange}
            error={errors.areaLocation}
          />

          <AdminFormField
            id="tm-email"
            name="email"
            type="email"
            label="Email ID"
            icon={Mail}
            placeholder="Enter official email address"
            value={form.email}
            onChange={handleFieldChange}
            error={errors.email}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminFormField
              id="tm-account"
              name="bankAccountNumber"
              type="password"
              inputMode="numeric"
              maxLength={18}
              label="Bank Account Number"
              icon={Landmark}
              placeholder="Enter bank account number"
              value={form.bankAccountNumber}
              onChange={handleFieldChange}
              error={errors.bankAccountNumber}
              hint="Encrypted and accessible only to authorized administrators."
            />
            <AdminFormField
              id="tm-ifsc"
              name="ifscCode"
              maxLength={11}
              label="IFSC Code"
              icon={Hash}
              placeholder="Enter IFSC code"
              value={form.ifscCode}
              onChange={handleFieldChange}
              error={errors.ifscCode}
              hint="11-character bank IFSC (e.g., SBIN0001234)."
            />
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-[#E5E7EB] pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={closeModal}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#DC2626] bg-white px-5 text-sm font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
            >
              Cancel
            </button>
            <div className="sm:w-52">
              <AdminSubmitButton loading={submitting} loadingText="Submitting…">
                Submit Registration
              </AdminSubmitButton>
            </div>
          </div>
        </form>
      </AdminRegistrationModal>
    </div>
  );
}
