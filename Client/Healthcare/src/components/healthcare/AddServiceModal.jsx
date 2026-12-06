import { Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CATEGORY_META } from '../../data/healthcare';
import {
  deriveArea,
  getAreaCoordinatesWithJitter,
  isValidIndianMobile,
  isValidPincode,
} from '../../utils/healthcareHelpers';

const CATEGORY_FORM_CONFIG = {
  hospitals: {
    modalTitle: 'Add Hospital to Directory',
    nameLabel: 'Hospital Name',
    namePlaceholder: 'e.g., Sahyadri Superspeciality Hospital',
    facilityTypes: ['Hospital', 'Superspeciality Hospital', 'Multispeciality Hospital', 'Maternity & Child Hospital'],
    specialtiesLabel: 'Specialties Available (comma-separated)',
    specialtiesPlaceholder: 'e.g., Cardiology, Neurology, Orthopedics',
    peopleLabel: 'Doctors & Their Specialties',
    personNamePlaceholder: 'Doctor Name',
    personRolePlaceholder: 'Specialty / Role',
    personQualPlaceholder: 'Qualification (e.g., MD, MS)',
    infoLabel: 'Hospital Info / Bed & ICU Details',
    infoPlaceholder: 'Bed capacity, ICU, Cath Lab, emergency support...',
  },
  clinics: {
    modalTitle: 'Add Clinic or Dispensary',
    nameLabel: 'Clinic / Dispensary Name',
    namePlaceholder: 'e.g., Shreenath Family Polyclinic',
    facilityTypes: ['Polyclinic', 'Outpatient Clinic', 'Municipal Dispensary', 'Charitable Dispensary'],
    specialtiesLabel: 'Specialties Available (comma-separated)',
    specialtiesPlaceholder: 'e.g., General Medicine, Pediatrics',
    peopleLabel: 'Doctors & Specialties',
    personNamePlaceholder: 'Doctor Name',
    personRolePlaceholder: 'Specialty',
    personQualPlaceholder: 'Qualification (e.g., MBBS, MD)',
    infoLabel: 'Clinic Info & OPD Timings',
    infoPlaceholder: 'OPD hours, facilities, immunization services...',
  },
  dental: {
    modalTitle: 'Add Dental Clinic',
    nameLabel: 'Dental Clinic Name',
    namePlaceholder: 'e.g., Align Dental & Orthodontic Clinic',
    facilityTypes: ['Orthodontic', 'Implant Center', 'Pediatric Dental', 'Multispeciality Dental'],
    specialtiesLabel: 'Dental Specialties Available (comma-separated)',
    specialtiesPlaceholder: 'e.g., Orthodontics, Dental Implants, Endodontics',
    peopleLabel: 'Dentists & Qualifications',
    personNamePlaceholder: 'Dentist Name',
    personRolePlaceholder: 'Dental Specialty',
    personQualPlaceholder: 'Qualification (e.g., BDS, MDS)',
    infoLabel: 'Clinic Info',
    infoPlaceholder: 'Dental chairs, CBCT/RVG, sterilization protocols...',
  },
  eye: {
    modalTitle: 'Add Eye Hospital',
    nameLabel: 'Eye Hospital / Netralaya Name',
    namePlaceholder: 'e.g., Netrajyoti Eye Hospital',
    facilityTypes: ['Superspeciality Eye Hospital', 'Eye Clinic', 'Laser Center'],
    specialtiesLabel: 'Eye Specialties Available (comma-separated)',
    specialtiesPlaceholder: 'e.g., Cataract, Retina, Glaucoma, LASIK, Squint',
    peopleLabel: 'Ophthalmologists & Specialties',
    personNamePlaceholder: 'Ophthalmologist Name',
    personRolePlaceholder: 'Specialty',
    personQualPlaceholder: 'Qualification (e.g., MS Ophthalmology)',
    infoLabel: 'Hospital Info',
    infoPlaceholder: 'Phacoemulsification, OCT, laser facilities...',
  },
  diagnostics: {
    modalTitle: 'Add Diagnostic Center',
    nameLabel: 'Center Name',
    namePlaceholder: 'e.g., Matrix Diagnostic Centre',
    facilityTypes: ['MRI & CT Scan Center', 'Radiology & Sonography', 'Multispeciality Diagnostic'],
    specialtiesLabel: 'Scans & Specialties Available (comma-separated)',
    specialtiesPlaceholder: 'e.g., MRI, CT, 4D Sonography, X-Ray, ECG',
    peopleLabel: 'Radiologists / Pathologists & Qualifications',
    personNamePlaceholder: 'Doctor Name',
    personRolePlaceholder: 'Role (e.g., Radiologist)',
    personQualPlaceholder: 'Qualification (e.g., MD Radiology)',
    infoLabel: 'Center Info',
    infoPlaceholder: '24x7 availability, reporting turnaround, home visits...',
  },
  pathology: {
    modalTitle: 'Add Pathology Lab',
    nameLabel: 'Lab Name',
    namePlaceholder: 'e.g., Metropolis Labs',
    facilityTypes: ['NABL Accredited Lab', 'Clinical Pathology Lab', 'Home Collection Hub'],
    specialtiesLabel: 'Tests & Panels Available (comma-separated)',
    specialtiesPlaceholder: 'e.g., CBC, HbA1c, Thyroid, Lipid Profile',
    peopleLabel: 'Pathologists & Qualifications',
    personNamePlaceholder: 'Pathologist Name',
    personRolePlaceholder: 'Role (e.g., Chief Pathologist)',
    personQualPlaceholder: 'Qualification (e.g., MD Pathology)',
    infoLabel: 'Lab Info (Home Collection & Report Turnaround)',
    infoPlaceholder: 'Doorstep phlebotomy, report delivery timeline...',
  },
  vaccination: {
    modalTitle: 'Add Vaccination Center',
    nameLabel: 'Center Name',
    namePlaceholder: 'e.g., Savedi Urban Health Vaccination Post',
    facilityTypes: ['Government Immunization Center', 'Municipal UHC', 'Private Pediatric Vaccination Clinic'],
    specialtiesLabel: 'Vaccines Available (comma-separated)',
    specialtiesPlaceholder: 'e.g., BCG, OPV, Pentavalent, Anti-Rabies, HPV',
    peopleLabel: 'Doctors & Medical Officers',
    personNamePlaceholder: 'Medical Officer / Doctor Name',
    personRolePlaceholder: 'Designation',
    personQualPlaceholder: 'Qualification (e.g., MBBS, MD Pediatrics)',
    infoLabel: 'Center Info & Session Timings',
    infoPlaceholder: 'Cold-chain storage, session days, U-WIN/Co-WIN...',
  },
  organ: {
    modalTitle: 'Add Organ Donation Center',
    nameLabel: 'Center / Bank / Foundation Name',
    namePlaceholder: 'e.g., Ahilyanagar Eye & Organ Retrieval Desk',
    facilityTypes: ['Authorized Organ Retrieval Center', 'Eye Bank', 'Skin Bank', 'Awareness NGO'],
    specialtiesLabel: 'Organs / Tissues Handled',
    organChoices: ['Heart', 'Lungs', 'Liver', 'Kidneys', 'Corneas', 'Skin', 'Whole Body'],
    peopleLabel: 'Transplant Coordinators & Specialists',
    personNamePlaceholder: 'Coordinator / Specialist Name',
    personRolePlaceholder: 'Role',
    personQualPlaceholder: 'Qualification (optional)',
    infoLabel: 'Center Info',
    infoPlaceholder: 'ZTCC registration, 24x7 retrieval helpline, pledge desk...',
  },
};

function createInitialForm(category) {
  const cfg = CATEGORY_FORM_CONFIG[category] || CATEGORY_FORM_CONFIG.hospitals;
  return {
    name: '',
    facilityType: cfg.facilityTypes[0],
    address: '',
    pincode: '',
    contact: '',
    specialtiesText: '',
    selectedOrgans: [],
    people: [{ name: '', role: '', qualification: '' }],
    info: '',
  };
}

/**
 * Single reusable category-driven "+ Add Service" registration modal.
 */
export default function AddServiceModal({
  isOpen,
  activeCategory,
  onClose,
  onSubmit,
}) {
  const categoryKey = activeCategory || 'hospitals';
  const config = CATEGORY_FORM_CONFIG[categoryKey] || CATEGORY_FORM_CONFIG.hospitals;
  const [form, setForm] = useState(() => createInitialForm(categoryKey));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setForm(createInitialForm(categoryKey));
      setErrors({});
    }
  }, [isOpen, categoryKey]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isOrgan = categoryKey === 'organ';

  const handlePersonChange = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      people: prev.people.map((p, i) => (i === index ? { ...p, [field]: value } : p)),
    }));
  };

  const addPersonRow = () => {
    setForm((prev) => ({
      ...prev,
      people: [...prev.people, { name: '', role: '', qualification: '' }],
    }));
  };

  const removePersonRow = (index) => {
    setForm((prev) => ({
      ...prev,
      people: prev.people.length > 1 ? prev.people.filter((_, i) => i !== index) : prev.people,
    }));
  };

  const toggleOrganChoice = (organ) => {
    setForm((prev) => {
      const exists = prev.selectedOrgans.includes(organ);
      return {
        ...prev,
        selectedOrgans: exists
          ? prev.selectedOrgans.filter((o) => o !== organ)
          : [...prev.selectedOrgans, organ],
      };
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 3) {
      nextErrors.name = `${config.nameLabel} is required (min 3 characters).`;
    }
    if (!form.facilityType) {
      nextErrors.facilityType = 'Please select a facility type.';
    }
    if (!form.address.trim() || form.address.trim().length < 8) {
      nextErrors.address = 'Complete address is required.';
    }
    if (!isValidPincode(form.pincode)) {
      nextErrors.pincode = 'Enter a valid 6-digit pincode (e.g., 414003).';
    }
    if (!isValidIndianMobile(form.contact)) {
      nextErrors.contact = 'Enter a valid 10-digit Indian mobile number starting with 6-9.';
    }

    if (isOrgan) {
      if (form.selectedOrgans.length === 0) {
        nextErrors.specialties = 'Select at least one organ or tissue.';
      }
    } else {
      const parsedSpecs = form.specialtiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (parsedSpecs.length === 0) {
        nextErrors.specialties = 'Enter at least one specialty or test.';
      }
    }

    const validPeople = form.people.filter((p) => p.name.trim() && p.role.trim());
    if (validPeople.length === 0) {
      nextErrors.people = 'Add at least one person with Name and Role/Specialty.';
    }

    if (!form.info.trim() || form.info.trim().length < 10) {
      nextErrors.info = 'Please provide brief facility details (min 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const fullAddress = form.address.includes(form.pincode.trim())
      ? form.address.trim()
      : `${form.address.trim()}, Ahilyanagar - ${form.pincode.trim()}`;

    const area = deriveArea(fullAddress);
    const { lat, lng } = getAreaCoordinatesWithJitter(area, Date.now() % 97);
    const meta = CATEGORY_META.find((c) => c.key === categoryKey);

    const parsedPeople = form.people
      .filter((p) => p.name.trim())
      .map((p) => ({
        name: p.name.trim(),
        role: p.role.trim(),
        qualification: p.qualification.trim(),
      }));

    const parsedSpecialties = isOrgan
      ? form.selectedOrgans
      : form.specialtiesText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

    const baseRecord = {
      id: `${categoryKey}-${Date.now()}`,
      category: categoryKey,
      name: form.name.trim(),
      facilityType: form.facilityType,
      address: fullAddress,
      area,
      pincode: form.pincode.trim(),
      contact: `+91 ${form.contact.trim().slice(0, 5)} ${form.contact.trim().slice(5)}`,
      info: form.info.trim(),
      image: meta?.coverImage || '',
      lat,
      lng,
      isMajor: false,
    };

    const finalRecord = isOrgan
      ? {
          ...baseRecord,
          organsHandled: parsedSpecialties,
          coordinators: parsedPeople,
        }
      : categoryKey === 'vaccination'
        ? {
            ...baseRecord,
            vaccines: parsedSpecialties,
            doctors: parsedPeople,
          }
        : {
            ...baseRecord,
            specialties: parsedSpecialties,
            doctors: parsedPeople,
          };

    onSubmit(categoryKey, finalRecord);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-service-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl flex flex-col overflow-hidden animate-modal-in"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#DC2626] text-white flex items-center justify-between shrink-0">
          <h3 id="add-service-modal-title" className="text-lg font-bold">
            {config.modalTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration modal"
            className="p-1.5 rounded-xl hover:bg-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="add-name" className="block text-xs font-semibold text-[#1F2937] mb-1">
                {config.nameLabel} *
              </label>
              <input
                id="add-name"
                type="text"
                placeholder={config.namePlaceholder}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.name && <p className="text-xs text-[#DC2626] mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="add-type" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Facility Type *
              </label>
              <select
                id="add-type"
                value={form.facilityType}
                onChange={(e) => setForm({ ...form, facilityType: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                {config.facilityTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.facilityType && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.facilityType}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="add-address" className="block text-xs font-semibold text-[#1F2937] mb-1">
              Address (include locality/road in Ahilyanagar) *
            </label>
            <input
              id="add-address"
              type="text"
              placeholder="e.g., Pipeline Road, Near Bhistabag Chowk, Savedi, Ahilyanagar"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            />
            {errors.address && <p className="text-xs text-[#DC2626] mt-1">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="add-pincode" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Pincode (6 digits) *
              </label>
              <input
                id="add-pincode"
                type="text"
                maxLength={6}
                placeholder="414003"
                value={form.pincode}
                onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, '') })}
                className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.pincode && <p className="text-xs text-[#DC2626] mt-1">{errors.pincode}</p>}
            </div>

            <div>
              <label htmlFor="add-contact" className="block text-xs font-semibold text-[#1F2937] mb-1">
                Contact Number (10-digit mobile) *
              </label>
              <input
                id="add-contact"
                type="tel"
                maxLength={10}
                placeholder="9822011001"
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value.replace(/\D/g, '') })}
                className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
              {errors.contact && <p className="text-xs text-[#DC2626] mt-1">{errors.contact}</p>}
            </div>
          </div>

          {/* Specialties or Organ Multi-Select */}
          <div>
            <label
              htmlFor={isOrgan ? undefined : 'add-specialties'}
              className="block text-xs font-semibold text-[#1F2937] mb-1"
            >
              {config.specialtiesLabel} *
            </label>
            {isOrgan ? (
              <div className="flex flex-wrap gap-2">
                {config.organChoices.map((organ) => {
                  const selected = form.selectedOrgans.includes(organ);
                  return (
                    <button
                      key={organ}
                      type="button"
                      onClick={() => toggleOrganChoice(organ)}
                      aria-pressed={selected}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626] ${
                        selected
                          ? 'bg-[#DC2626] text-white border-[#DC2626]'
                          : 'bg-white text-[#1F2937] border-[#E5E7EB] hover:border-[#DC2626]'
                      }`}
                    >
                      {organ}
                    </button>
                  );
                })}
              </div>
            ) : (
              <input
                id="add-specialties"
                type="text"
                placeholder={config.specialtiesPlaceholder}
                value={form.specialtiesText}
                onChange={(e) => setForm({ ...form, specialtiesText: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
            )}
            {errors.specialties && (
              <p className="text-xs text-[#DC2626] mt-1">{errors.specialties}</p>
            )}
          </div>

          {/* Repeatable People Rows */}
          <div className="bg-[#FEF2F2]/60 border border-[#E5E7EB] rounded-xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#1F2937]">{config.peopleLabel} *</span>
              <button
                type="button"
                onClick={addPersonRow}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C]"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Row</span>
              </button>
            </div>

            {form.people.map((person, index) => (
              <div key={index} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  aria-label={`Person ${index + 1} name`}
                  placeholder={config.personNamePlaceholder}
                  value={person.name}
                  onChange={(e) => handlePersonChange(index, 'name', e.target.value)}
                  className="sm:col-span-4 px-2.5 py-2 text-xs bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                <input
                  type="text"
                  aria-label={`Person ${index + 1} role`}
                  placeholder={config.personRolePlaceholder}
                  value={person.role}
                  onChange={(e) => handlePersonChange(index, 'role', e.target.value)}
                  className="sm:col-span-4 px-2.5 py-2 text-xs bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                <input
                  type="text"
                  aria-label={`Person ${index + 1} qualification`}
                  placeholder={config.personQualPlaceholder}
                  value={person.qualification}
                  onChange={(e) => handlePersonChange(index, 'qualification', e.target.value)}
                  className="sm:col-span-3 px-2.5 py-2 text-xs bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removePersonRow(index)}
                    disabled={form.people.length === 1}
                    aria-label={`Remove person row ${index + 1}`}
                    className="p-1.5 text-[#6B7280] hover:text-[#DC2626] disabled:opacity-40"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
            {errors.people && <p className="text-xs text-[#DC2626]">{errors.people}</p>}
          </div>

          {/* Info */}
          <div>
            <label htmlFor="add-info" className="block text-xs font-semibold text-[#1F2937] mb-1">
              {config.infoLabel} *
            </label>
            <textarea
              id="add-info"
              rows={3}
              placeholder={config.infoPlaceholder}
              value={form.info}
              onChange={(e) => setForm({ ...form, info: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            />
            {errors.info && <p className="text-xs text-[#DC2626] mt-1">{errors.info}</p>}
          </div>

          {/* Actions */}
          <div className="pt-2 border-t border-[#E5E7EB] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-[#1F2937] border border-[#E5E7EB] hover:bg-[#FEF2F2]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-sm font-semibold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            >
              Submit Service
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
