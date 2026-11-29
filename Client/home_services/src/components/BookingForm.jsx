import React, { useState } from "react";
import { X } from "lucide-react";
import BookingStatusBadge from "./BookingStatusBadge";

const TIME_SLOTS = ["09:00 AM – 11:00 AM", "11:30 AM – 01:30 PM", "02:30 PM – 04:30 PM", "05:00 PM – 07:00 PM"];

export default function BookingForm({ provider, providers = [], onClose, onConfirmBooking }) {
  const [selectedProviderId, setSelectedProviderId] = useState(provider?.id || providers[0]?.id || "");
  const activeProvider = providers.find((p) => p.id === selectedProviderId) || provider;

  const [serviceName, setServiceName] = useState(activeProvider?.categoryName || "");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState("form"); // form | review
  const [error, setError] = useState("");

  const handleReview = (e) => {
    e.preventDefault();
    setError("");
    if (!activeProvider || !date || !address.trim()) {
      setError("Please select a provider, booking date, and address.");
      return;
    }
    setStep("review");
  };

  const handleConfirm = () => {
    const newBooking = {
      id: `BKG-${Date.now().toString().slice(-6)}`,
      providerName: activeProvider.businessName,
      serviceName: serviceName || activeProvider.categoryName,
      date,
      slot,
      address: address.trim(),
      notes: notes.trim(),
      status: "Pending",
      storageNote: "Session demo state (awaiting backend slot confirmation)",
    };
    if (onConfirmBooking) onConfirmBooking(newBooking);
    onClose();
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-lg w-full p-6 shadow-xl my-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#1F2937]">Book Service Appointment</h2>
            <p className="text-xs text-[#6B7280]">Slot availability is tentative until backend confirmation is wired.</p>
          </div>
          <button type="button" onClick={onClose} className="text-[#6B7280] cursor-pointer"><X className="w-5 h-5" /></button>
        </div>

        {error && (
          <div role="alert" className="mb-3 p-3 rounded-xl bg-[#FEF2F2] text-[#B91C1C] border border-[#DC2626]/30 text-xs font-medium">
            {error}
          </div>
        )}

        {step === "form" ? (
          <form onSubmit={handleReview} noValidate className="space-y-3.5 text-sm">
            {providers.length > 0 && (
              <div>
                <label className="block font-medium mb-1">Provider *</label>
                <select
                  value={selectedProviderId}
                  onChange={(e) => setSelectedProviderId(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white"
                >
                  {providers.map((p) => (
                    <option key={p.id} value={p.id}>{p.businessName} ({p.categoryName})</option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block font-medium mb-1">Service</label>
              <input value={serviceName} onChange={(e) => setServiceName(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-medium mb-1">Booking Date *</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
              </div>
              <div>
                <label className="block font-medium mb-1">Preferred Time Slot</label>
                <select value={slot} onChange={(e) => setSlot(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white">
                  {TIME_SLOTS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-medium mb-1">Service Address *</label>
              <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>

            <div>
              <label className="block font-medium mb-1">Special Instructions</label>
              <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
            </div>

            <div className="pt-2 flex justify-end gap-2.5">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-[#E5E7EB] font-semibold cursor-pointer">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold cursor-pointer">Review Booking</button>
            </div>
          </form>
        ) : (
          <div className="space-y-3 text-sm">
            <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#E5E7EB] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#1F2937]">{activeProvider?.businessName}</span>
                <BookingStatusBadge status="Pending" />
              </div>
              <p><strong>Service:</strong> {serviceName || activeProvider?.categoryName}</p>
              <p><strong>Date & Slot:</strong> {date} • {slot}</p>
              <p><strong>Address:</strong> {address}</p>
              {notes && <p><strong>Instructions:</strong> {notes}</p>}
            </div>

            <div className="pt-2 flex justify-end gap-2.5">
              <button type="button" onClick={() => setStep("form")} className="px-4 py-2 rounded-xl border border-[#E5E7EB] font-semibold cursor-pointer">Back</button>
              <button type="button" onClick={handleConfirm} className="px-5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold cursor-pointer">
                Confirm Booking
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}