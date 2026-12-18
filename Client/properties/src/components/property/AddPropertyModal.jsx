import React, { useState, useEffect } from "react";
import { X, CheckCircle2, Building2 } from "lucide-react";
import {
  AHILYANAGAR_LOCALITIES,
  PROPERTY_CATEGORIES,
  formatINR,
} from "../../data/ahilyanagarPropertyData";

const CATEGORY_FORM_CONFIG = {
  "houses-villas": {
    heading: "Add Villa / House",
    nameLabel: "House / Villa Name",
    listingOptions: ["Rent", "Buy"],
    showCarpet: false,
    showFloor: false,
    showPlot: true,
    showBuiltUp: true,
    showPlotType: false,
    showRoadFacing: false,
  },
  "flats-apartments": {
    heading: "Add Flat / Apartment",
    nameLabel: "Apartment / Building Name",
    listingOptions: ["Rent", "Buy"],
    showCarpet: true,
    showFloor: true,
    showPlot: false,
    showBuiltUp: true,
    showPlotType: false,
    showRoadFacing: false,
  },
  "residential-houses": {
    heading: "Add Residential House",
    nameLabel: "House Name",
    listingOptions: ["Rent", "Buy"],
    showCarpet: false,
    showFloor: false,
    showPlot: true,
    showBuiltUp: true,
    showPlotType: false,
    showRoadFacing: false,
  },
  "na-plots-land": {
    heading: "Add NA Plot / Land",
    nameLabel: "Plot / Land Name",
    listingOptions: ["Buy", "Rent", "Lease"],
    showCarpet: false,
    showFloor: false,
    showPlot: true,
    showBuiltUp: false,
    showPlotType: true,
    showRoadFacing: true,
  },
  "buildings-offices": {
    heading: "Add Office / Building",
    nameLabel: "Building / Office Name",
    listingOptions: ["Buy", "Rent"],
    showCarpet: true,
    showFloor: true,
    showPlot: false,
    showBuiltUp: true,
    showPlotType: false,
    showRoadFacing: false,
  },
  "boys-pg-hostels": {
    heading: "Add Boys PG / Hostel",
    nameLabel: "Boys PG / Hostel Name",
    listingOptions: ["PG / Hostel"],
    showCarpet: false,
    showFloor: true,
    showPlot: false,
    showBuiltUp: true,
    showPlotType: false,
    showRoadFacing: false,
  },
  "girls-pg-hostels": {
    heading: "Add Girls PG / Hostel",
    nameLabel: "Girls PG / Hostel Name",
    listingOptions: ["PG / Hostel"],
    showCarpet: false,
    showFloor: true,
    showPlot: false,
    showBuiltUp: true,
    showPlotType: false,
    showRoadFacing: false,
  },
  "retail-shops-showrooms": {
    heading: "Add Shop / Showroom",
    nameLabel: "Shop / Showroom Name",
    listingOptions: ["Rent", "Buy"],
    showCarpet: true,
    showFloor: true,
    showPlot: false,
    showBuiltUp: true,
    showPlotType: false,
    showRoadFacing: true,
  },
};

const ADDABLE_CATEGORIES = PROPERTY_CATEGORIES.filter((c) => c.supportsAddForm);

export default function AddPropertyModal({ categoryId, onClose, onAddProperty }) {
  const [selectedCategory, setSelectedCategory] = useState(
    categoryId === "choose" ? "" : categoryId
  );

  const activeCatId = selectedCategory || "houses-villas";
  const cfg = CATEGORY_FORM_CONFIG[activeCatId] || CATEGORY_FORM_CONFIG["houses-villas"];

  const [form, setForm] = useState({
    name: "",
    listingType: cfg.listingOptions[0],
    landmark: "",
    locality: AHILYANAGAR_LOCALITIES[0],
    address: "",
    ownerName: "",
    contact: "",
    configuration: "",
    plotType: "NA Plot",
    roadFacing: "",
    carpetArea: "",
    builtUpArea: "",
    floorInfo: "",
    plotArea: "",
    priceAmount: "",
    previews: [],
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleSelectCategory = (catId) => {
    const nextCfg = CATEGORY_FORM_CONFIG[catId] || CATEGORY_FORM_CONFIG["houses-villas"];
    setSelectedCategory(catId);
    setForm((prev) => ({ ...prev, listingType: nextCfg.listingOptions[0] }));
  };

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.readAsDataURL(file);
          })
      )
    ).then((urls) => {
      setForm((prev) => ({ ...prev, previews: urls }));
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const digitsOnly = form.contact.replace(/\D/g, "");
    if (!form.name.trim() || !form.address.trim() || !form.ownerName.trim() || !form.priceAmount) {
      setError("Please fill in all required fields marked with *.");
      return;
    }
    if (digitsOnly.length < 10) {
      setError("Please enter a valid 10-digit contact phone number.");
      return;
    }

    const numericPrice = Number(form.priceAmount);
    const isMonthly =
      form.listingType === "Rent" ||
      form.listingType === "Lease" ||
      form.listingType === "PG / Hostel";
    const formattedPrice =
      form.listingType === "PG / Hostel"
        ? `${formatINR(numericPrice)} / month per bed`
        : isMonthly
        ? `${formatINR(numericPrice)} / month`
        : formatINR(numericPrice);

    const catMeta = PROPERTY_CATEGORIES.find((c) => c.id === activeCatId);

    const newRecord = {
      id: `custom-${Date.now()}`,
      categoryId: activeCatId,
      name: form.name.trim(),
      listingType: form.listingType === "Lease" ? "Rent" : form.listingType,
      leaseLabel: form.listingType === "Lease" ? "Lease" : undefined,
      propertyType: cfg.showPlotType ? form.plotType : catMeta?.title || "Property",
      landType: cfg.showPlotType ? form.plotType : undefined,
      landmark: form.landmark.trim() || "Not provided",
      locality: form.locality,
      address: form.address.trim(),
      ownerName: form.ownerName.trim(),
      contact: form.contact.trim(),
      configuration: [
        form.configuration.trim(),
        form.floorInfo.trim() ? `Floor: ${form.floorInfo.trim()}` : "",
        form.roadFacing.trim() ? `Road/Facing: ${form.roadFacing.trim()}` : "",
      ]
        .filter(Boolean)
        .join(" | ") || "Not provided",
      carpetArea: form.carpetArea.trim() || undefined,
      builtUpArea: form.builtUpArea.trim() || undefined,
      floorInfo: form.floorInfo.trim() || undefined,
      plotArea: form.plotArea.trim() || undefined,
      priceAmount: numericPrice,
      priceLabel: formattedPrice,
      image:
        form.previews[0] ||
        catMeta?.image ||
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
      gallery: form.previews,
    };

    setError("");
    onAddProperty(newRecord);
    setSubmitted(true);
    setTimeout(() => {
      onClose(activeCatId);
    }, 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-text-heading/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      onClick={() => onClose()}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-surface-white rounded-2xl max-w-xl w-full border border-line shadow-2xl overflow-hidden my-8"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] bg-[#FFF7F7]">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#DC2626]" />
            <h3 className="text-lg font-bold text-[#1F2937]">
              {!selectedCategory ? "Post Your Property FREE — Select Category" : cfg.heading}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onClose()}
            className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#1F2937] hover:bg-[#FEE2E2]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!selectedCategory ? (
          <div className="p-6 space-y-4">
            <p className="text-xs text-[#6B7280]">
              Choose the property category to open its tailored registration form:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ADDABLE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className="text-left rounded-xl border border-line hover:border-brand-primary hover:bg-surface-veryLight p-3.5 transition"
                >
                  <p className="text-sm font-bold text-[#1F2937]">{cat.title}</p>
                  <p className="text-[11px] text-[#6B7280] mt-0.5 line-clamp-2">{cat.description}</p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-sm">
            {categoryId === "choose" && (
              <div className="flex items-center justify-between bg-[#FFF7F7] border border-[#FEE2E2] rounded-lg px-3 py-2 text-xs">
                <span className="font-semibold text-[#1F2937]">
                  Category: {PROPERTY_CATEGORIES.find((c) => c.id === activeCatId)?.title}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCategory("")}
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  Change Category
                </button>
              </div>
            )}

            {error && (
              <div className="rounded-lg bg-[#FEF2F2] border border-[#EF4444] text-[#B91C1C] px-3.5 py-2.5 text-xs font-semibold">
                {error}
              </div>
            )}

            {submitted && (
              <div className="rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Listing saved in browser localStorage and added to this category!
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                {cfg.nameLabel} *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#1F2937] mb-1">Listing Type *</label>
                <select
                  value={form.listingType}
                  onChange={(e) => setForm({ ...form, listingType: e.target.value })}
                  className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 bg-white focus:outline-none focus:border-[#DC2626]"
                >
                  {cfg.listingOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2937] mb-1">Locality *</label>
                <select
                  value={form.locality}
                  onChange={(e) => setForm({ ...form, locality: e.target.value })}
                  className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 bg-white focus:outline-none focus:border-[#DC2626]"
                >
                  {AHILYANAGAR_LOCALITIES.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Street / Landmark</label>
              <input
                type="text"
                value={form.landmark}
                onChange={(e) => setForm({ ...form, landmark: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                Locality &amp; Full Address *
              </label>
              <input
                type="text"
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#1F2937] mb-1">Owner Name *</label>
                <input
                  type="text"
                  required
                  value={form.ownerName}
                  onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                  className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1F2937] mb-1">Contact Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98XXXXXXXX"
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
                />
              </div>
            </div>

            {cfg.showPlotType && (
              <div>
                <label className="block text-xs font-semibold text-[#1F2937] mb-1">Plot Type *</label>
                <select
                  value={form.plotType}
                  onChange={(e) => setForm({ ...form, plotType: e.target.value })}
                  className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 bg-white focus:outline-none focus:border-[#DC2626]"
                >
                  <option value="NA Plot">NA Plot</option>
                  <option value="Residential Plot">Residential Plot</option>
                  <option value="Farmhouse / NA Plot">Farmhouse / NA Plot</option>
                  <option value="Commercial / Storage Land">Commercial / Storage Land</option>
                  <option value="Industrial / Logistics Land">Industrial / Logistics Land</option>
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                Configuration / Details
              </label>
              <input
                type="text"
                value={form.configuration}
                onChange={(e) => setForm({ ...form, configuration: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cfg.showCarpet && (
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937] mb-1">Carpet Area</label>
                  <input
                    type="text"
                    placeholder="e.g. 950 sq. ft."
                    value={form.carpetArea}
                    onChange={(e) => setForm({ ...form, carpetArea: e.target.value })}
                    className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
                  />
                </div>
              )}
              {cfg.showBuiltUp && (
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937] mb-1">Built-up Area</label>
                  <input
                    type="text"
                    placeholder="e.g. 1,200 sq. ft."
                    value={form.builtUpArea}
                    onChange={(e) => setForm({ ...form, builtUpArea: e.target.value })}
                    className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
                  />
                </div>
              )}
              {cfg.showPlot && (
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937] mb-1">Plot Area</label>
                  <input
                    type="text"
                    placeholder="e.g. 2,000 sq. ft."
                    value={form.plotArea}
                    onChange={(e) => setForm({ ...form, plotArea: e.target.value })}
                    className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
                  />
                </div>
              )}
              {cfg.showFloor && (
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                    Floor Number / Total Floors
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 3rd Floor out of 5"
                    value={form.floorInfo}
                    onChange={(e) => setForm({ ...form, floorInfo: e.target.value })}
                    className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
                  />
                </div>
              )}
              {cfg.showRoadFacing && (
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                    Road Width / Facing / Details
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 12m Road, East Facing"
                    value={form.roadFacing}
                    onChange={(e) => setForm({ ...form, roadFacing: e.target.value })}
                    className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                Expected {form.listingType === "Buy" ? "Price" : "Rent / Price"} (₹) *
              </label>
              <input
                type="number"
                min="1"
                required
                value={form.priceAmount}
                onChange={(e) => setForm({ ...form, priceAmount: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 focus:outline-none focus:border-[#DC2626]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Property Images</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFiles}
                className="w-full text-xs text-[#6B7280]"
              />
              {form.previews.length > 0 && (
                <div className="flex gap-2 mt-2 overflow-x-auto">
                  {form.previews.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`Preview ${idx + 1}`}
                      className="h-16 w-20 object-cover rounded-lg border border-[#E5E7EB]"
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => onClose()}
                className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-xs font-semibold text-[#1F2937] hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold transition"
              >
                Save Listing
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
