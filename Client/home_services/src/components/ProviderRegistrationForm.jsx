import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function ProviderRegistrationForm({
  isOpen,
  onClose,
  categoryName = "Plumber",
  categorySlug = "plumber",
  onDemoRegister,
}) {
  const [form, setForm] = useState({
    providerName: "",
    businessName: "",
    ownerName: "",
    phone: "",
    alternatePhone: "",
    email: "",
    professionType: categoryName,
    professionName: categoryName,
    description: "",
    experienceYears: "",
    servicesOffered: "",
    startingFees: "",
    pricingType: "Per Visit",
    address: "",
    locality: "",
    city: "Ahilyanagar",
    pinCode: "",
    serviceAreas: "",
    workingDays: "Mon – Sat",
    openingTime: "09:00",
    closingTime: "19:00",
    available24x7: false,
    homeVisit: true,
    govIdProof: "",
    licenceNumber: "",
    documentFileName: "",
    acceptedTerms: false,
  });
  const [error, setError] = useState("");
  const [demoNotice, setDemoNotice] = useState("");

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      professionType: categoryName,
      professionName: categoryName,
    }));
  }, [categoryName]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setDemoNotice("");

    if (!form.providerName.trim() || !form.businessName.trim() || !form.ownerName.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("Please fill in all required personal, contact, and address fields.");
      return;
    }
    if (!form.acceptedTerms) {
      setError("Please accept the terms and conditions to proceed.");
      return;
    }

    if (onDemoRegister) {
      onDemoRegister({
        id: `demo-reg-${Date.now()}`,
        categorySlug,
        categoryName,
        businessName: form.businessName.trim(),
        ownerName: form.ownerName.trim(),
        address: `${form.address.trim()}, ${form.city.trim()}`,
        locality: form.locality.trim() || "Savedi, Ahilyanagar",
        phone: `Demo Entry: ${form.phone.trim()}`,
        startingFee: Number(form.startingFees) || 200,
        pricingType: form.pricingType,
        rating: 0,
        reviewsCount: 0,
        workingHours: form.available24x7 ? "24×7" : `${form.openingTime} – ${form.closingTime}`,
        availableNow: true,
        description: form.description.trim() || `${categoryName} registration added in frontend demo mode.`,
        isDemo: true,
        badgeLabel: "Demo Listing",
        verificationStatus: "Verification Pending",
      });
    }

    setDemoNotice(
      "Frontend Demo Mode: Stored only in current browser state (not yet persisted to a backend database; verification pending)."
    );
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-2xl w-full p-6 shadow-xl my-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#1F2937]">{categoryName} Registration</h2>
            <p className="text-xs text-[#6B7280]">Category pre-filled: {categoryName} (Frontend Demo Mode)</p>
          </div>
          <button type="button" onClick={onClose} className="text-[#6B7280] cursor-pointer"><X className="w-5 h-5" /></button>
        </div>

        {error && (
          <div role="alert" className="mb-3 p-3 rounded-xl bg-[#FEF2F2] text-[#B91C1C] border border-[#DC2626]/30 text-xs font-medium">
            {error}
          </div>
        )}
        {demoNotice && (
          <div role="status" className="mb-3 p-3 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 text-xs font-medium">
            {demoNotice}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4 text-sm max-h-[75vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-medium mb-1">Service Provider Name *</label>
              <input value={form.providerName} onChange={(e) => setForm({ ...form, providerName: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Business / Shop Name *</label>
              <input value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Owner Name *</label>
              <input value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Contact Number *</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Alternate Contact Number</label>
              <input value={form.alternatePhone} onChange={(e) => setForm({ ...form, alternatePhone: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Email Address</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Profession Type</label>
              <input value={form.professionType} onChange={(e) => setForm({ ...form, professionType: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Profession / Service Name</label>
              <input value={form.professionName} onChange={(e) => setForm({ ...form, professionName: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Experience in Years</label>
              <input type="number" value={form.experienceYears} onChange={(e) => setForm({ ...form, experienceYears: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Starting Fees (₹)</label>
              <input type="number" value={form.startingFees} onChange={(e) => setForm({ ...form, startingFees: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Pricing Type</label>
              <select value={form.pricingType} onChange={(e) => setForm({ ...form, pricingType: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white">
                <option value="Per Visit">Per Visit</option>
                <option value="Per Hour">Per Hour</option>
                <option value="Per Day">Per Day</option>
                <option value="Fixed Price">Fixed Price</option>
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Area / Locality</label>
              <input value={form.locality} onChange={(e) => setForm({ ...form, locality: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Complete Address *</label>
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block font-medium mb-1">City</label>
              <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">PIN Code</label>
              <input value={form.pinCode} onChange={(e) => setForm({ ...form, pinCode: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
            <div>
              <label className="block font-medium mb-1">Licence / Certificate No.</label>
              <input value={form.licenceNumber} onChange={(e) => setForm({ ...form, licenceNumber: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={form.available24x7} onChange={(e) => setForm({ ...form, available24x7: e.target.checked })} />
              24×7 Availability
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={form.homeVisit} onChange={(e) => setForm({ ...form, homeVisit: e.target.checked })} />
              Home Visit Availability
            </label>
          </div>

          <div>
            <label className="block font-medium mb-1">Supporting Document Upload</label>
            <input
              type="file"
              onChange={(e) => setForm({ ...form, documentFileName: e.target.files?.[0]?.name || "" })}
              className="w-full text-xs text-[#6B7280]"
            />
          </div>

          <label className="flex items-center gap-2 text-xs font-medium">
            <input type="checkbox" checked={form.acceptedTerms} onChange={(e) => setForm({ ...form, acceptedTerms: e.target.checked })} />
            I agree to the Terms and Conditions for listing on the portal. *
          </label>

          <div className="pt-2 flex justify-end gap-2.5">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-[#E5E7EB] font-semibold cursor-pointer">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold cursor-pointer">
              Submit Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}