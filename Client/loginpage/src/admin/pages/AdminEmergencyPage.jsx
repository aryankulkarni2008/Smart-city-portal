import { useState } from 'react';
import { Building2, Hash, Landmark, Mail, MapPin, Phone } from 'lucide-react';
import AdminFormField from '../components/AdminFormField.jsx';
import AdminPageHeader from '../components/AdminPageHeader.jsx';
import AdminPosterCard from '../components/AdminPosterCard.jsx';
import AdminPosterGrid from '../components/AdminPosterGrid.jsx';
import AdminRegistrationModal from '../components/AdminRegistrationModal.jsx';
import AdminSubmitButton from '../components/AdminSubmitButton.jsx';
import { useAdmin } from '../context/useAdmin.js';
import { EMERGENCY_ADMIN_POSTERS } from '../data/adminCatalog.js';
import { submitAdminRegistration } from '../services/adminApi.js';
import {
  validateBankAccountField,
  validateEmailField,
  validateIfscField,
  validateMobileField,
  validatePoliceContactField,
  validateRequired,
} from '../utils/adminValidators.js';

const INITIAL_BLOOD_BANK = {
  bloodBankName: '',
  email: '',
  contactNumber: '',
  bankAccountNumber: '',
  ifscCode: '',
};

const INITIAL_POLICE = {
  policeStationName: '',
  areaLocation: '',
  contactNumber: '',
  email: '',
};

export default function AdminEmergencyPage() {
  const { refreshNotifications } = useAdmin();
  const [activeForm, setActiveForm] = useState(null); // 'blood-bank' | 'police-station' | null
  const [idempotencyKey, setIdempotencyKey] = useState('');
  const [bloodForm, setBloodForm] = useState(INITIAL_BLOOD_BANK);
  const [policeForm, setPoliceForm] = useState(INITIAL_POLICE);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState(null);

  const openModal = (formType) => {
    setActiveForm(formType);
    setIdempotencyKey(crypto.randomUUID());
    setBloodForm(INITIAL_BLOOD_BANK);
    setPoliceForm(INITIAL_POLICE);
    setErrors({});
    setSubmitError('');
    setSubmittedRequest(null);
  };

  const closeModal = () => {
    setActiveForm(null);
    setErrors({});
    setSubmitError('');
    setSubmittedRequest(null);
  };

  const handleBloodField = (event) => {
    const { name, value } = event.target;
    const nextValue =
      name === 'contactNumber'
        ? value.replace(/\D/g, '').slice(0, 10)
        : name === 'bankAccountNumber'
          ? value.replace(/\D/g, '').slice(0, 18)
          : name === 'ifscCode'
            ? value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 11)
            : value;
    setBloodForm((prev) => ({ ...prev, [name]: nextValue }));
    setSubmitError('');
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handlePoliceField = (event) => {
    const { name, value } = event.target;
    setPoliceForm((prev) => ({ ...prev, [name]: value }));
    setSubmitError('');
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmitBloodBank = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = {
      bloodBankName: validateRequired(bloodForm.bloodBankName, 'Blood bank name'),
      email: validateEmailField(bloodForm.email),
      contactNumber: validateMobileField(bloodForm.contactNumber),
      bankAccountNumber: validateBankAccountField(bloodForm.bankAccountNumber),
      ifscCode: validateIfscField(bloodForm.ifscCode),
    };
    const filtered = Object.fromEntries(Object.entries(nextErrors).filter(([, v]) => v));
    setErrors(filtered);
    if (Object.keys(filtered).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const response = await submitAdminRegistration({
        category: 'Blood Bank',
        idempotencyKey,
        ...bloodForm,
      });
      setSubmittedRequest(response.request);
      refreshNotifications();
    } catch (err) {
      if (err.errors && Object.keys(err.errors).length > 0) {
        setErrors((prev) => ({ ...prev, ...err.errors }));
      }
      setSubmitError(err.message || 'Unable to submit blood bank registration.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitPoliceStation = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = {
      policeStationName: validateRequired(policeForm.policeStationName, 'Police station name'),
      areaLocation: validateRequired(policeForm.areaLocation, 'Area / Location'),
      contactNumber: validatePoliceContactField(policeForm.contactNumber),
      email: validateEmailField(policeForm.email),
    };
    const filtered = Object.fromEntries(Object.entries(nextErrors).filter(([, v]) => v));
    setErrors(filtered);
    if (Object.keys(filtered).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const response = await submitAdminRegistration({
        category: 'Police Station',
        idempotencyKey,
        ...policeForm,
      });
      setSubmittedRequest(response.request);
      refreshNotifications();
    } catch (err) {
      if (err.errors && Object.keys(err.errors).length > 0) {
        setErrors((prev) => ({ ...prev, ...err.errors }));
      }
      setSubmitError(err.message || 'Unable to submit police station registration.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <AdminPageHeader
        badge="Emergency Administration"
        title="Emergency Services Management"
        description="Link authorized blood banks and police stations across Ahilyanagar, and view category posters prepared for emergency dispatch integration."
      />

      <AdminPosterGrid>
        {EMERGENCY_ADMIN_POSTERS.map((poster) => (
          <AdminPosterCard
            key={poster.id}
            title={poster.title}
            description={poster.description}
            image={poster.image}
            iconKey={poster.iconKey}
            actionLabel={poster.actionLabel}
            onAction={poster.formType ? () => openModal(poster.formType) : undefined}
          />
        ))}
      </AdminPosterGrid>

      <AdminRegistrationModal
        isOpen={activeForm === 'blood-bank'}
        onClose={closeModal}
        title="Blood Bank Registration"
        subtitle="Submit official blood bank and banking records for administrator verification."
        selectedCategory="Blood Bank Services"
        iconKey="droplets"
        submitError={submitError}
        submittedRequest={submittedRequest}
      >
        <form onSubmit={handleSubmitBloodBank} noValidate className="space-y-4">
          <AdminFormField
            id="bb-name"
            name="bloodBankName"
            label="Blood Bank Name"
            icon={Building2}
            placeholder="Enter blood bank name"
            value={bloodForm.bloodBankName}
            onChange={handleBloodField}
            error={errors.bloodBankName}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminFormField
              id="bb-email"
              name="email"
              type="email"
              label="Email ID"
              icon={Mail}
              placeholder="Enter official email address"
              value={bloodForm.email}
              onChange={handleBloodField}
              error={errors.email}
            />
            <AdminFormField
              id="bb-contact"
              name="contactNumber"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              label="Contact Number"
              icon={Phone}
              placeholder="Enter contact number"
              value={bloodForm.contactNumber}
              onChange={handleBloodField}
              error={errors.contactNumber}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminFormField
              id="bb-account"
              name="bankAccountNumber"
              type="password"
              inputMode="numeric"
              maxLength={18}
              label="Bank Account Number"
              icon={Landmark}
              placeholder="Enter bank account number"
              value={bloodForm.bankAccountNumber}
              onChange={handleBloodField}
              error={errors.bankAccountNumber}
              hint="Encrypted and stored privately for authorized administrators."
            />
            <AdminFormField
              id="bb-ifsc"
              name="ifscCode"
              maxLength={11}
              label="IFSC Code"
              icon={Hash}
              placeholder="Enter IFSC code"
              value={bloodForm.ifscCode}
              onChange={handleBloodField}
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

      <AdminRegistrationModal
        isOpen={activeForm === 'police-station'}
        onClose={closeModal}
        title="Police Station Registration"
        subtitle="Register an Ahilyanagar police station jurisdiction and official contact line."
        selectedCategory="Police Stations"
        iconKey="shield"
        submitError={submitError}
        submittedRequest={submittedRequest}
      >
        <form onSubmit={handleSubmitPoliceStation} noValidate className="space-y-4">
          <AdminFormField
            id="ps-name"
            name="policeStationName"
            label="Police Station Name"
            icon={Building2}
            placeholder="Enter police station name"
            value={policeForm.policeStationName}
            onChange={handlePoliceField}
            error={errors.policeStationName}
          />

          <AdminFormField
            id="ps-area"
            name="areaLocation"
            label="Area / Location"
            icon={MapPin}
            placeholder="Enter police station area or location"
            value={policeForm.areaLocation}
            onChange={handlePoliceField}
            error={errors.areaLocation}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AdminFormField
              id="ps-contact"
              name="contactNumber"
              type="tel"
              label="Contact Number"
              icon={Phone}
              placeholder="Enter contact number"
              value={policeForm.contactNumber}
              onChange={handlePoliceField}
              error={errors.contactNumber}
            />
            <AdminFormField
              id="ps-email"
              name="email"
              type="email"
              label="Email ID"
              icon={Mail}
              placeholder="Enter official email address"
              value={policeForm.email}
              onChange={handlePoliceField}
              error={errors.email}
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
