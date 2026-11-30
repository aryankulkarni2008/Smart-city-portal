import React, { useState } from "react";
import { X } from "lucide-react";
import { ADVERTISEMENT_TYPES, EDUCATION_CATEGORIES } from "../data/educationDirectory";

export default function AdvertisementForm({
  isOpen,
  onClose,
  verifiedInstitutions = [],
  onSubmitAd,
}) {
  const [form, setForm] = useState({
    institutionId: verifiedInstitutions[0]?._id || "",
    institutionCategory: verifiedInstitutions[0]?.category || EDUCATION_CATEGORIES[0].name,
    institutionAddress: verifiedInstitutions[0]?.address || "",
    authorizedPerson: "",
    contactNumber: "",
    email: "",
    advertisementTitle: "",
    advertisementType: ADVERTISEMENT_TYPES[0],
    course: "",
    description: "",
    posterName: "",
    startDate: "",
    endDate: "",
    website: "",
    additionalInfo: "",
  });
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  if (!isOpen) return null;

  const handleSelectInstitution = (id) => {
    const match = verifiedInstitutions.find((i) => i._id === id);
    setForm((prev) => ({
      ...prev,
      institutionId: id,
      institutionCategory: match?.category || prev.institutionCategory,
      institutionAddress: match?.address || prev.institutionAddress,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setStatusMsg("");

    if (!form.institutionId) {
      setError("Only registered and verified institutions can submit advertisements.");
      return;
    }
    if (
      !form.advertisementTitle.trim() ||
      !form.description.trim() ||
      !form.authorizedPerson.trim() ||
      !form.contactNumber.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const selectedInst = verifiedInstitutions.find((i) => i._id === form.institutionId);
    onSubmitAd({
      ...form,
      institutionName: selectedInst?.institutionName || "",
      approvalStatus: "Pending",
    });
    setStatusMsg(
      "Client-side session preview only: stored in memory with Pending status (not persisted to a backend database yet)."
    );
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-2xl w-full p-6 shadow-xl my-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#1F2937]">Publish Education Announcement</h2>
            <p className="text-xs text-[#6B7280]">Restricted to registered and verified institutions.</p>
          </div>
          <button type="button" onClick={onClose} className="text-[#6B7280] cursor-pointer"><X className="w-5 h-5" /></button>
        </div>

        {error && <div role="alert" className="mb-3 p-3 rounded-xl bg-[#FEF2F2] text-[#B91C1C] border border-[#DC2626]/30 text-xs">{error}</div>}
        {statusMsg && <div role="status" className="mb-3 p-3 rounded-xl bg-[#FFF7F7] text-[#1F2937] border border-[#FEE2E2] text-xs">{statusMsg}</div>}

        {verifiedInstitutions.length === 0 ? (
          <p className="text-sm text-[#6B7280] py-4">
            No verified institutions are currently available to publish advertisements.
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5 text-sm max-h-[75vh] overflow-y-auto pr-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-medium mb-1">Verified Institution Name *</label>
                <select
                  value={form.institutionId}
                  onChange={(e) => handleSelectInstitution(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white"
                >
                  {verifiedInstitutions.map((inst) => (
                    <option key={inst._id} value={inst._id}>{inst.institutionName}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">Advertisement Type *</label>
                <select
                  value={form.advertisementType}
                  onChange={(e) => setForm({ ...form, advertisementType: e.target.value })}
                  className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white"
                >
                  {ADVERTISEMENT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">Authorized Person Name *</label>
                <input value={form.authorizedPerson} onChange={(e) => setForm({ ...form, authorizedPerson: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Contact Number *</label>
                <input value={form.contactNumber} onChange={(e) => setForm({ ...form, contactNumber: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Email Address</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Course or Program</label>
                <input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Start Date</label>
                <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">End Date</label>
                <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
            </div>

            <div>
              <label className="block font-medium mb-1">Advertisement Title *</label>
              <input value={form.advertisementTitle} onChange={(e) => setForm({ ...form, advertisementTitle: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>

            <div>
              <label className="block font-medium mb-1">Advertisement Description *</label>
              <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div>
                <label className="block font-medium text-sm mb-1">Advertisement Poster Upload</label>
                <input type="file" onChange={(e) => setForm({ ...form, posterName: e.target.files?.[0]?.name || "" })} />
              </div>
              <div>
                <label className="block font-medium text-sm mb-1">Official Website</label>
                <input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
            </div>

            <div>
              <label className="block font-medium mb-1">Additional Information</label>
              <input value={form.additionalInfo} onChange={(e) => setForm({ ...form, additionalInfo: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>

            <div className="pt-2 flex justify-end gap-2.5">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-[#E5E7EB] font-semibold cursor-pointer">Close</button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold cursor-pointer">
                Submit Advertisement
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}