import { useState } from 'react';
import { Building2, Hash, Landmark, Mail, Phone } from 'lucide-react';
import AdminFormField from '../components/AdminFormField.jsx';
import AdminPageHeader from '../components/AdminPageHeader.jsx';
import AdminPosterCard from '../components/AdminPosterCard.jsx';
import AdminPosterGrid from '../components/AdminPosterGrid.jsx';
import AdminRegistrationModal from '../components/AdminRegistrationModal.jsx';
import AdminSubmitButton from '../components/AdminSubmitButton.jsx';
import { useAdmin } from '../context/useAdmin.js';
import { HOSPITALITY_ADMIN_CATEGORIES } from '../data/adminCatalog.js';
import { submitAdminRegistration } from '../services/adminApi.js';
import {
  validateBankAccountField,
  validateEmailField,
  validateIfscField,
  validateMobileField,
  validateRequired,
} from '../utils/adminValidators.js';

const INITIAL_HOSPITALITY = {
  businessName: '',
  contactNumber: '',
  email: '',
  bankAccountNumber: '',
  ifscCode: '',
};

export default function AdminHotelsFoodPage() {
  const { refreshNotifications } = useAdmin();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [idempotencyKey, setIdempotencyKey] = useState('');
  const [form, setForm] = useState(INITIAL_HOSPITALITY);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState(null);

  const openModal = (category) => {
    setSelectedCategory(category);
    setIdempotencyKey(crypto.randomUUID());
    setForm(INITIAL_HOSPITALITY);
    setErrors({});
    setSubmitError('');
    setSubmittedRequest(null);
  };

  const closeModal = () => {
    setSelectedCategory(null);
    setErrors({});
    setSubmitError('');
    setSubmittedRequest(null);
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    const nextValue =
      name === 'contactNumber'
        ? value.replace(/\D/g, '').slice(0, 10)
        : name === 'bankAccountNumber'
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
    if (submitting || !selectedCategory) return;

    const nextErrors = {
      businessName: validateRequired(form.businessName, 'Hotel / Business name'),
      contactNumber: validateMobileField(form.contactNumber),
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
        category: 'Hotels and Food',
        serviceCategory: selectedCategory.title,
        idempotencyKey,
        ...form,
      });
      setSubmittedRequest(response.request);
      refreshNotifications();
    } catch (err) {
      if (err.errors && Object.keys(err.errors).length > 0) {
        setErrors((prev) => ({ ...prev, ...err.errors }));
      }
      setSubmitError(err.message || 'Unable to submit hospitality registration.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <AdminPageHeader
        badge="Hospitality Administration"
        title="Browse by Hospitality Category"
        description="Select any category below to inspect verified listings, specialties, contacts, and map directions."
      />

      <AdminPosterGrid>
        {HOSPITALITY_ADMIN_CATEGORIES.map((category) => (
          <AdminPosterCard
            key={category.id}
            title={category.title}
            description={category.description}
            image={category.image}
            iconKey={category.iconKey}
            actionLabel="Link Service"
            onAction={() => openModal(category)}
          />
        ))}
      </AdminPosterGrid>

      <AdminRegistrationModal
        isOpen={Boolean(selectedCategory)}
        onClose={closeModal}
        title="Hospitality Service Registration"
        subtitle="Submit hotel, dining, or catering business details for administrator verification."
        selectedCategory={selectedCategory?.title}
        iconKey={selectedCategory?.iconKey || 'hotelsFood'}
        submitError={submitError}
        submittedRequest={submittedRequest}
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <AdminFormField
            id="hf-business-name"
            name="businessName"
            label="Hotel / Business Name"
            icon={Building2}
            placeholder="Enter hotel or business name"
            value={form.businessName}
            onChange={handleFieldChange}
            error={errors.businessName}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminFormField
              id="hf-contact"
              name="contactNumber"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              label="Contact Number"
              icon={Phone}
              placeholder="Enter contact number"
              value={form.contactNumber}
              onChange={handleFieldChange}
              error={errors.contactNumber}
            />
            <AdminFormField
              id="hf-email"
              name="email"
              type="email"
              label="Email ID"
              icon={Mail}
              placeholder="Enter official email address"
              value={form.email}
              onChange={handleFieldChange}
              error={errors.email}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminFormField
              id="hf-account"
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
              id="hf-ifsc"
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
