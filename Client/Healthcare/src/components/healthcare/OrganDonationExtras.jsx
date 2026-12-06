import { CheckCircle2, HeartHandshake, Phone, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { isValidIndianMobile } from '../../utils/healthcareHelpers';

const PLEDGE_ORGAN_OPTIONS = [
  'All Organs',
  'Heart',
  'Lungs',
  'Liver',
  'Kidneys',
  'Pancreas',
  'Corneas',
  'Skin',
];

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const INITIAL_PLEDGE = {
  fullName: '',
  age: '',
  bloodGroup: '',
  emergencyName: '',
  emergencyPhone: '',
  organs: ['All Organs'],
  witnessName: '',
};

/**
 * Organ Donation quick-reference guide, ZTCC/NOTTO badges, and Pledge Your Organs modal.
 */
export default function OrganDonationExtras({ onShowToast }) {
  const [pledgeOpen, setPledgeOpen] = useState(false);
  const [form, setForm] = useState(INITIAL_PLEDGE);
  const [errors, setErrors] = useState({});
  const [pledgeRecorded, setPledgeRecorded] = useState(false);

  useEffect(() => {
    if (!pledgeOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setPledgeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pledgeOpen]);

  const toggleOrgan = (option) => {
    if (option === 'All Organs') {
      setForm((prev) => ({
        ...prev,
        organs: prev.organs.includes('All Organs') ? [] : ['All Organs'],
      }));
      return;
    }

    setForm((prev) => {
      const withoutAll = prev.organs.filter((o) => o !== 'All Organs');
      const exists = withoutAll.includes(option);
      const next = exists
        ? withoutAll.filter((o) => o !== option)
        : [...withoutAll, option];
      return { ...prev, organs: next };
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Full name is required (min 3 characters).';
    }
    const ageNum = Number(form.age);
    if (!form.age || Number.isNaN(ageNum) || ageNum < 18 || ageNum > 100) {
      nextErrors.age = 'Donor must be 18 years or older.';
    }
    if (!form.bloodGroup) {
      nextErrors.bloodGroup = 'Please select a blood group.';
    }
    if (!form.emergencyName.trim()) {
      nextErrors.emergencyName = 'Emergency family contact name is required.';
    }
    if (!isValidIndianMobile(form.emergencyPhone)) {
      nextErrors.emergencyPhone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (form.organs.length === 0) {
      nextErrors.organs = 'Select at least one organ or tissue to pledge.';
    }
    if (!form.witnessName.trim()) {
      nextErrors.witnessName = 'Next-of-kin witness name is required.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setPledgeRecorded(true);
    onShowToast('Organ donation pledge recorded (demo). Thank you!', 'success');
    setPledgeOpen(false);
    setForm(INITIAL_PLEDGE);
    setErrors({});
  };

  return (
    <div className="mb-6 rounded-2xl bg-[#FEF2F2] border border-[#DC2626]/20 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-[#1F2937] flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
            <span>Organ & Tissue Donation Quick Reference (Ahilyanagar / ZTCC Pune)</span>
          </h4>
          <p className="text-xs text-[#6B7280] mt-1">
            Regulatory body for Ahilyanagar zone: <strong className="text-[#1F2937]">ZTCC Pune</strong> (Zonal Transplant Coordination Centre, Pune) under SOTTO Maharashtra and NOTTO (
            <span className="underline text-[#DC2626]">ztccpune.org</span>).
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPledgeOpen(true)}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
        >
          <HeartHandshake className="w-4 h-4" aria-hidden="true" />
          <span>Pledge Your Organs</span>
        </button>
      </div>

      {pledgeRecorded && (
        <div className="flex items-center gap-2 text-xs font-semibold text-green-700 bg-white border border-green-200 rounded-xl px-3 py-2">
          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" aria-hidden="true" />
          <span>Pledge recorded (demo) — Share your decision with your family and next of kin.</span>
        </div>
      )}

      {/* Quick Reference Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-white rounded-xl p-3 border border-[#E5E7EB]">
          <p className="font-bold text-[#DC2626] mb-1">Vital Organs (Post Brain-Stem Death)</p>
          <p className="text-[#1F2937] leading-relaxed">
            Heart (4–6 hrs), Lungs (4–8 hrs), Liver (12–15 hrs), Kidneys (24–48 hrs), Pancreas (12–24 hrs), Intestines (6–10 hrs).
          </p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-[#E5E7EB]">
          <p className="font-bold text-[#DC2626] mb-1">Living Donor Organs</p>
          <p className="text-[#1F2937] leading-relaxed">
            One Kidney, Part of Liver, Part of Pancreas.
          </p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-[#E5E7EB]">
          <p className="font-bold text-[#DC2626] mb-1">Tissues (Within 6–24 hrs)</p>
          <p className="text-[#1F2937] leading-relaxed">
            Corneas (within 6 hours), Skin, Heart Valves, Bone & Tendons (after cardiac/natural death).
          </p>
        </div>
      </div>

      {/* Helpline & Legal Badges */}
      <div className="flex flex-col sm:flex-row gap-2.5 text-xs">
        <a
          href="tel:1800114770"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-[#DC2626]/30 text-[#1F2937] font-semibold hover:border-[#DC2626]"
        >
          <Phone className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
          <span>24x7 National Organ & Tissue Helpline (NOTTO): 1800-11-4770 (Toll-Free)</span>
        </a>
        <div className="inline-flex items-start gap-2 px-3 py-2 rounded-xl bg-white border border-[#E5E7EB] text-[#6B7280] flex-1">
          <ShieldCheck className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Governed by The Transplantation of Human Organs and Tissues Act (THOA), 1994 & Rules 2014. Zero financial cost is charged to the donor family after brain-stem death certification.
          </span>
        </div>
      </div>

      {/* Pledge Modal */}
      {pledgeOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setPledgeOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pledge-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl overflow-hidden animate-modal-in max-h-[90vh] flex flex-col"
          >
            <div className="px-5 py-4 bg-[#DC2626] text-white flex items-center justify-between">
              <h3 id="pledge-modal-title" className="text-base font-bold">
                Pledge Your Organs (Demo Form)
              </h3>
              <button
                type="button"
                onClick={() => setPledgeOpen(false)}
                aria-label="Close organ pledge modal"
                className="p-1 rounded-lg hover:bg-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-3.5 overflow-y-auto">
              <div>
                <label htmlFor="pledge-name" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Full Name *
                </label>
                <input
                  id="pledge-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                {errors.fullName && <p className="text-xs text-[#DC2626] mt-1">{errors.fullName}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="pledge-age" className="block text-xs font-semibold text-[#1F2937] mb-1">
                    Age (18+) *
                  </label>
                  <input
                    id="pledge-age"
                    type="number"
                    min="18"
                    max="100"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  />
                  {errors.age && <p className="text-xs text-[#DC2626] mt-1">{errors.age}</p>}
                </div>

                <div>
                  <label htmlFor="pledge-blood" className="block text-xs font-semibold text-[#1F2937] mb-1">
                    Blood Group *
                  </label>
                  <select
                    id="pledge-blood"
                    value={form.bloodGroup}
                    onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  >
                    <option value="">Select</option>
                    {BLOOD_GROUPS.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                  {errors.bloodGroup && <p className="text-xs text-[#DC2626] mt-1">{errors.bloodGroup}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="pledge-emergency-name" className="block text-xs font-semibold text-[#1F2937] mb-1">
                    Emergency Family Contact Name *
                  </label>
                  <input
                    id="pledge-emergency-name"
                    type="text"
                    value={form.emergencyName}
                    onChange={(e) => setForm({ ...form, emergencyName: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  />
                  {errors.emergencyName && (
                    <p className="text-xs text-[#DC2626] mt-1">{errors.emergencyName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="pledge-emergency-phone" className="block text-xs font-semibold text-[#1F2937] mb-1">
                    Emergency Contact Phone *
                  </label>
                  <input
                    id="pledge-emergency-phone"
                    type="tel"
                    maxLength={10}
                    placeholder="10-digit mobile"
                    value={form.emergencyPhone}
                    onChange={(e) => setForm({ ...form, emergencyPhone: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  />
                  {errors.emergencyPhone && (
                    <p className="text-xs text-[#DC2626] mt-1">{errors.emergencyPhone}</p>
                  )}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                  Organs / Tissues Selected *
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PLEDGE_ORGAN_OPTIONS.map((option) => {
                    const selected = form.organs.includes(option);
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => toggleOrgan(option)}
                        aria-pressed={selected}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors focus:outline-none focus:ring-2 focus:ring-[#DC2626] ${
                          selected
                            ? 'bg-[#DC2626] text-white border-[#DC2626]'
                            : 'bg-white text-[#1F2937] border-[#E5E7EB] hover:border-[#DC2626]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {errors.organs && <p className="text-xs text-[#DC2626] mt-1">{errors.organs}</p>}
              </div>

              <div>
                <label htmlFor="pledge-witness" className="block text-xs font-semibold text-[#1F2937] mb-1">
                  Next-of-Kin Witness Name *
                </label>
                <input
                  id="pledge-witness"
                  type="text"
                  value={form.witnessName}
                  onChange={(e) => setForm({ ...form, witnessName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                />
                {errors.witnessName && (
                  <p className="text-xs text-[#DC2626] mt-1">{errors.witnessName}</p>
                )}
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPledgeOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-[#1F2937] border border-[#E5E7EB] hover:bg-[#FEF2F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                >
                  Submit Pledge
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
