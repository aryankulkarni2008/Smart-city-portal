import React, { useState } from "react";
import { X } from "lucide-react";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const AMBULANCE_TYPES = ["Basic", "Oxygen", "Cardiac", "Ventilator"];

export default function RegistrationModal({ mode = "ambulance", isOpen, onClose, onDemoAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    ownerName: "",
    driverName: "",
    phone: "",
    altPhone: "",
    email: "",
    address: "",
    city: "Ahilyanagar",
    operatingHours: "Open 24 Hours",
    licenceNumber: "",
    vehicleNumber: "",
    ambulanceType: "Basic",
    services: "",
    facilities: "",
    serviceCategory: "",
    homeDelivery: "No",
    is24x7: "Yes",
    bloodGroups: [],
    documentName: "",
  });
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  if (!isOpen) return null;

  const handleField = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleBloodGroup = (group) => {
    setFormData((prev) => {
      const exists = prev.bloodGroups.includes(group);
      return {
        ...prev,
        bloodGroups: exists
          ? prev.bloodGroups.filter((g) => g !== group)
          : [...prev.bloodGroups, group],
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback({ type: "", message: "" });

    if (
      !formData.name.trim() ||
      !formData.ownerName.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim() ||
      !formData.licenceNumber.trim()
    ) {
      setFeedback({
        type: "error",
        message: "Please fill out all required (*) fields before submitting.",
      });
      return;
    }

    if (mode === "ambulance" && (!formData.driverName.trim() || !formData.vehicleNumber.trim())) {
      setFeedback({
        type: "error",
        message: "Driver Name and Ambulance Vehicle Name/Number are required.",
      });
      return;
    }

    if (onDemoAdd) {
      onDemoAdd({
        id: `demo-${Date.now()}`,
        name: formData.name.trim(),
        address: `${formData.address.trim()}, ${formData.city.trim()}`,
        phone: formData.phone.trim(),
        availability: formData.operatingHours.trim(),
        category: mode === "ambulance" ? `${formData.ambulanceType} Ambulance (Demo)` : "Demo Entry",
        services: formData.services || formData.facilities || "",
      });
    }

    setFeedback({
      type: "info",
      message:
        "Demo registration mode: Added to local session preview only. Backend database persistence is not yet connected.",
    });
  };

  const titleMap = {
    ambulance: "Ambulance Service Registration",
    "blood-bank": "Blood Bank Registration",
    "medical-service": "24×7 Medical Service Registration",
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-2xl w-full p-6 shadow-xl my-8">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#1F2937]">{titleMap[mode]}</h2>
            <p className="text-xs text-[#6B7280]">
              Frontend Demo Mode — entries are temporary until backend API integration is added.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration modal"
            className="text-[#6B7280] hover:text-[#1F2937] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {feedback.message && (
          <div
            role="alert"
            className={`mb-4 p-3.5 rounded-xl text-sm font-medium ${
              feedback.type === "error"
                ? "bg-[#FEF2F2] text-[#B91C1C] border border-[#DC2626]/30"
                : "bg-amber-50 text-amber-900 border border-amber-200"
            }`}
          >
            {feedback.message}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-[#1F2937] mb-1">
                {mode === "ambulance"
                  ? "Ambulance Service Name *"
                  : mode === "blood-bank"
                  ? "Blood Bank Name *"
                  : "Medical Store / Service Name *"}
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleField}
                className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-medium text-[#1F2937] mb-1">
                {mode === "blood-bank" ? "Registration / Owner Name *" : "Owner Name *"}
              </label>
              <input
                name="ownerName"
                value={formData.ownerName}
                onChange={handleField}
                className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
              />
            </div>

            {mode === "ambulance" && (
              <>
                <div>
                  <label className="block font-medium text-[#1F2937] mb-1">Driver Name *</label>
                  <input
                    name="driverName"
                    value={formData.driverName}
                    onChange={handleField}
                    className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#1F2937] mb-1">
                    Ambulance Vehicle Name / Number *
                  </label>
                  <input
                    name="vehicleNumber"
                    value={formData.vehicleNumber}
                    onChange={handleField}
                    className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#1F2937] mb-1">Ambulance Type</label>
                  <select
                    name="ambulanceType"
                    value={formData.ambulanceType}
                    onChange={handleField}
                    className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
                  >
                    {AMBULANCE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block font-medium text-[#1F2937] mb-1">Contact Number *</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleField}
                className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-medium text-[#1F2937] mb-1">
                Alternate Contact Number
              </label>
              <input
                name="altPhone"
                value={formData.altPhone}
                onChange={handleField}
                className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-medium text-[#1F2937] mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleField}
                className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-medium text-[#1F2937] mb-1">City</label>
              <input
                name="city"
                value={formData.city}
                onChange={handleField}
                className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-medium text-[#1F2937] mb-1">Operating Hours</label>
              <input
                name="operatingHours"
                value={formData.operatingHours}
                onChange={handleField}
                className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-medium text-[#1F2937] mb-1">
                {mode === "blood-bank"
                  ? "Blood Bank Licence Number *"
                  : mode === "medical-service"
                  ? "Drug Licence Number *"
                  : "Registration / Licence Number *"}
              </label>
              <input
                name="licenceNumber"
                value={formData.licenceNumber}
                onChange={handleField}
                className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-[#1F2937] mb-1">Complete Address *</label>
            <input
              name="address"
              value={formData.address}
              onChange={handleField}
              className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
            />
          </div>

          {mode === "blood-bank" && (
            <div>
              <span className="block font-medium text-[#1F2937] mb-1.5">
                Blood Groups Available
              </span>
              <div className="flex flex-wrap gap-2">
                {BLOOD_GROUPS.map((bg) => {
                  const selected = formData.bloodGroups.includes(bg);
                  return (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => toggleBloodGroup(bg)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                        selected
                          ? "bg-[#DC2626] text-white border-[#DC2626]"
                          : "bg-white text-[#1F2937] border-[#E5E7EB]"
                      }`}
                    >
                      {bg}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {mode === "medical-service" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-medium text-[#1F2937] mb-1">Service Category</label>
                <input
                  name="serviceCategory"
                  value={formData.serviceCategory}
                  onChange={handleField}
                  className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-medium text-[#1F2937] mb-1">
                  Home Delivery Availability
                </label>
                <select
                  name="homeDelivery"
                  value={formData.homeDelivery}
                  onChange={handleField}
                  className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
              <div>
                <label className="block font-medium text-[#1F2937] mb-1">24×7 Availability</label>
                <select
                  name="is24x7"
                  value={formData.is24x7}
                  onChange={handleField}
                  className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>
          )}

          <div>
            <label className="block font-medium text-[#1F2937] mb-1">
              {mode === "ambulance"
                ? "Available Services"
                : mode === "blood-bank"
                ? "Available Facilities"
                : "Additional Notes"}
            </label>
            <input
              name={mode === "blood-bank" ? "facilities" : "services"}
              value={mode === "blood-bank" ? formData.facilities : formData.services}
              onChange={handleField}
              className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2"
            />
          </div>

          <div>
            <label className="block font-medium text-[#1F2937] mb-1">
              Upload Supporting Documents / Licence
            </label>
            <input
              type="file"
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, documentName: e.target.files?.[0]?.name || "" }))
              }
              className="w-full text-xs text-[#6B7280]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E5E7EB] text-[#1F2937] font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold cursor-pointer"
            >
              Submit Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}