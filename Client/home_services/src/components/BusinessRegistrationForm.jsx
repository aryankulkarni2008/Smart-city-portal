import React, { useState } from "react";
import { X } from "lucide-react";

export default function BusinessRegistrationForm({ isOpen, onClose }) {
  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    professionType: "",
    professionName: "",
    categories: "",
    description: "",
    phone: "",
    altPhone: "",
    email: "",
    address: "",
    locality: "",
    city: "Ahilyanagar",
    pinCode: "",
    startingFees: "",
    pricingType: "Per Visit",
    additionalCharges: "",
    experience: "",
    workingHours: "",
    workingDays: "",
    servicesAvailable: "",
    serviceAreas: "",
    logoFile: "",
    docFile: "",
  });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setNotice("");
    if (!form.businessName.trim() || !form.ownerName.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("Business Name, Owner Name, Contact Number, and Complete Address are required.");
      return;
    }
    setNotice(
      "Demo Mode Notice: Submitted in local frontend state only (verification pending; not saved to database until backend API is connected)."
    );
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-2xl w-full p-6 shadow-xl my-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#1F2937]">Business Registration – Home Services</h2>
            <p className="text-xs text-[#6B7280]">Frontend preview mode — verification pending.</p>
          </div>
          <button type="button" onClick={onClose} className="text-[#6B7280] cursor-pointer"><X className="w-5 h-5" /></button>
        </div>

        {error && <div role="alert" className="mb-3 p-3 rounded-xl bg-[#FEF2F2] text-[#B91C1C] border border-[#DC2626]/30 text-xs">{error}</div>}
        {notice && <div role="status" className="mb-3 p-3 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 text-xs">{notice}</div>}

        <form onSubmit={handleSubmit} noValidate className="space-y-3.5 text-sm max-h-[75vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-medium mb-1">Business Name *</label>
              <input value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Business Owner Name *</label>
              <input value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Profession Type</label>
              <input value={form.professionType} onChange={(e) => setForm({ ...form, professionType: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Profession Name</label>
              <input value={form.professionName} onChange={(e) => setForm({ ...form, professionName: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Contact Number *</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Alternate Contact Number</label>
              <input value={form.altPhone} onChange={(e) => setForm({ ...form, altPhone: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Email Address</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Starting Fees (₹)</label>
              <input value={form.startingFees} onChange={(e) => setForm({ ...form, startingFees: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Pricing Type</label>
              <input value={form.pricingType} onChange={(e) => setForm({ ...form, pricingType: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Additional Charges</label>
              <input value={form.additionalCharges} onChange={(e) => setForm({ ...form, additionalCharges: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Complete Business Address *</label>
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block font-medium mb-1">Area / Locality</label>
              <input value={form.locality} onChange={(e) => setForm({ ...form, locality: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">City</label>
              <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">PIN Code</label>
              <input value={form.pinCode} onChange={(e) => setForm({ ...form, pinCode: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div>
              <label className="block font-medium text-sm mb-1">Upload Business Logo</label>
              <input type="file" onChange={(e) => setForm({ ...form, logoFile: e.target.files?.[0]?.name || "" })} />
            </div>
            <div>
              <label className="block font-medium text-sm mb-1">Upload Relevant Documents</label>
              <input type="file" onChange={(e) => setForm({ ...form, docFile: e.target.files?.[0]?.name || "" })} />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2.5">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-[#E5E7EB] font-semibold cursor-pointer">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold cursor-pointer">
              Submit Business Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}