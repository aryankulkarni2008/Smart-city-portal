import React, { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";

export default function ServiceRequestForm({ provider, onClose, onCreated }) {
  const [form, setForm] = useState({
    citizenName: "",
    phone: "",
    email: "",
    serviceTitle: provider?.categoryName || "",
    problemDescription: "",
    address: "",
    locality: provider?.locality || "",
    preferredDate: "",
    preferredTime: "",
    instructions: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);

  if (!provider) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const digitsOnly = form.phone.replace(/\D/g, "");
    if (!form.citizenName.trim() || !form.phone.trim() || !form.problemDescription.trim() || !form.address.trim() || !form.preferredDate) {
      setError("Please fill in all required fields.");
      return;
    }
    if (digitsOnly.length < 10) {
      setError("Please enter a valid contact number (at least 10 digits).");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const refId = `REQ-AHN-${Math.floor(100000 + Math.random() * 900000)}`;
      const created = { ...form, refId, providerName: provider.businessName, mode: "Session Demo" };
      setReceipt(created);
      setSubmitting(false);
      if (onCreated) onCreated(created);
    }, 300);
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-xl w-full p-6 shadow-xl my-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#1F2937]">Request Service – {provider.businessName}</h2>
            <p className="text-xs text-[#6B7280]">Frontend session preview (backend API not yet connected).</p>
          </div>
          <button type="button" onClick={onClose} className="text-[#6B7280] cursor-pointer"><X className="w-5 h-5" /></button>
        </div>

        {receipt ? (
          <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 space-y-2 text-sm">
            <div className="flex items-center gap-2 font-bold text-[#DC2626]">
              <CheckCircle2 className="w-5 h-5" />
              Session Request Logged (Demo State Only)
            </div>
            <p><strong>Reference ID:</strong> {receipt.refId}</p>
            <p><strong>Provider:</strong> {receipt.providerName}</p>
            <p><strong>Preferred Date/Time:</strong> {receipt.preferredDate} {receipt.preferredTime}</p>
            <div className="pt-2 flex justify-end">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl bg-[#DC2626] text-white text-xs font-semibold cursor-pointer">
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5 text-sm">
            {error && (
              <div role="alert" className="p-3 rounded-xl bg-[#FEF2F2] text-[#B91C1C] border border-[#DC2626]/30 text-xs font-medium">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-medium mb-1">Citizen Name *</label>
                <input value={form.citizenName} onChange={(e) => setForm({ ...form, citizenName: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Contact Number *</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Email Address</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Selected Service</label>
                <input value={form.serviceTitle} onChange={(e) => setForm({ ...form, serviceTitle: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Preferred Service Date *</label>
                <input type="date" value={form.preferredDate} onChange={(e) => setForm({ ...form, preferredDate: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Preferred Time</label>
                <input type="time" value={form.preferredTime} onChange={(e) => setForm({ ...form, preferredTime: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Area / Locality</label>
                <input value={form.locality} onChange={(e) => setForm({ ...form, locality: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Complete Address *</label>
                <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
            </div>

            <div>
              <label className="block font-medium mb-1">Problem Description *</label>
              <textarea rows={2} value={form.problemDescription} onChange={(e) => setForm({ ...form, problemDescription: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>

            <div>
              <label className="block font-medium mb-1">Additional Instructions</label>
              <input value={form.instructions} onChange={(e) => setForm({ ...form, instructions: e.target.value })} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>

            <div className="pt-2 flex justify-end gap-2.5">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-[#E5E7EB] font-semibold cursor-pointer">Cancel</button>
              <button type="submit" disabled={submitting} className="px-5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold cursor-pointer disabled:opacity-60">
                {submitting ? "Submitting..." : "Submit Request"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}