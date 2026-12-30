import React, { useState, useEffect, useRef } from "react";
import {
  X,
  CheckCircle2,
  Building2,
  UploadCloud,
  ImagePlus,
  Trash2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  AHILYANAGAR_LOCALITIES,
  PROPERTY_CATEGORIES,
  formatINR,
} from "../../data/ahilyanagarPropertyData";
import {
  MAX_PROPERTY_IMAGES,
  processPropertyImageFiles,
} from "../../utils/propertyStorage";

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
  const [imageErrors, setImageErrors] = useState([]);
  const [isProcessingImages, setIsProcessingImages] = useState(false);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef(null);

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

  const openFilePicker = () => {
    if (isProcessingImages || submitted) return;
    fileInputRef.current?.click();
  };

  const processSelectedFiles = async (fileList) => {
    if (!fileList || fileList.length === 0) return;
    setImageErrors([]);
    setIsProcessingImages(true);
    try {
      const { accepted, errors } = await processPropertyImageFiles(
        fileList,
        form.previews.length
      );
      if (accepted.length > 0) {
        setForm((prev) => ({
          ...prev,
          previews: [...prev.previews, ...accepted],
        }));
      }
      if (errors.length > 0) {
        setImageErrors(errors);
      }
    } finally {
      setIsProcessingImages(false);
    }
  };

  const handleFiles = async (e) => {
    const files = e.target.files;
    await processSelectedFiles(files);
    // Reset input value so re-selecting the same file still fires onChange.
    e.target.value = "";
  };

  const handleDropFiles = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);
    if (isProcessingImages || submitted) return;
    await processSelectedFiles(e.dataTransfer?.files);
  };

  const handleRemoveImage = (imageId) => {
    setImageErrors([]);
    setForm((prev) => ({
      ...prev,
      previews: prev.previews.filter((img) => img.id !== imageId),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isProcessingImages || submitted) return;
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
    const imageUrls = form.previews.map((img) => img.dataUrl).filter(Boolean);
    const parsedPlotSqFt = form.plotArea
      ? parseFloat(form.plotArea.replace(/,/g, ""))
      : NaN;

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
      plotSqFt: Number.isFinite(parsedPlotSqFt) && parsedPlotSqFt > 0 ? parsedPlotSqFt : undefined,
      priceAmount: numericPrice,
      priceLabel: formattedPrice,
      image:
        imageUrls[0] ||
        catMeta?.image ||
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
      gallery: imageUrls,
    };

    setError("");
    onAddProperty(newRecord);
    setSubmitted(true);
    setTimeout(() => {
      onClose(activeCatId);
    }, 850);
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

            {error && (
              <div className="rounded-lg bg-[#FEF2F2] border border-[#EF4444] text-[#B91C1C] px-3.5 py-2.5 text-xs font-semibold">
                {error}
              </div>
            )}

            {submitted && (
              <div className="rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Property listing saved successfully! Updating category listings...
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
                placeholder="e.g. 3 BHK, 3 Bedrooms, 2 Bathrooms, Semi-Furnished"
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

            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="block text-xs font-semibold text-[#1F2937]">
                  Property Photos ({form.previews.length}/{MAX_PROPERTY_IMAGES})
                </span>
                {form.previews.length > 0 && form.previews.length < MAX_PROPERTY_IMAGES && (
                  <button
                    type="button"
                    onClick={openFilePicker}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] border border-[#FEE2E2] px-3 py-1.5 text-xs font-semibold transition"
                  >
                    <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                    Add More Images
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                id="property-images-input"
                type="file"
                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                multiple
                onChange={handleFiles}
                className="hidden"
              />

              {form.previews.length === 0 ? (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={openFilePicker}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openFilePicker();
                    }
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingOver(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setIsDraggingOver(false);
                  }}
                  onDrop={handleDropFiles}
                  aria-label="Upload Property Images — click to browse and select photos from your device"
                  className={`group cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-all focus:outline-none focus:ring-2 focus:ring-[#DC2626]/30 ${
                    isDraggingOver
                      ? "border-[#DC2626] bg-[#FEE2E2]/60"
                      : "border-[#FCA5A5] bg-[#FEF2F2] hover:border-[#DC2626] hover:bg-[#FFF7F7]"
                  }`}
                >
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[#FEE2E2] bg-white text-[#DC2626] shadow-sm transition-transform duration-200 group-hover:scale-105">
                    {isProcessingImages ? (
                      <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
                    ) : (
                      <UploadCloud className="h-7 w-7" aria-hidden="true" />
                    )}
                  </div>

                  <p className="text-sm font-bold text-[#1F2937]">
                    Upload Property Images
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    Click here to browse and select property photos from your device.
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#6B7280]">
                    JPG, JPEG, PNG, WEBP · Max 5 MB per image (up to {MAX_PROPERTY_IMAGES} photos)
                  </p>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openFilePicker();
                      }}
                      disabled={isProcessingImages}
                      className="prop-btn-primary inline-flex items-center gap-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold px-4 py-2.5 shadow-sm transition"
                    >
                      <ImagePlus className="w-4 h-4" aria-hidden="true" />
                      {isProcessingImages ? "Processing..." : "Choose Images"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[#E5E7EB] bg-[#FEF2F2]/60 p-3.5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#FEE2E2]">
                    <div className="flex items-center gap-2 min-w-0">
                      <button
                        type="button"
                        onClick={openFilePicker}
                        aria-label="Upload more property images"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FEE2E2] bg-white text-[#DC2626] hover:border-[#DC2626] transition"
                      >
                        {isProcessingImages ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <UploadCloud className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#1F2937] truncate">
                          Upload Property Images
                        </p>
                        <p className="text-[11px] text-[#6B7280] truncate">
                          JPG, JPEG, PNG, WEBP · First image is used as the listing cover
                        </p>
                      </div>
                    </div>

                    {form.previews.length < MAX_PROPERTY_IMAGES && (
                      <button
                        type="button"
                        onClick={openFilePicker}
                        disabled={isProcessingImages}
                        className="prop-btn-primary inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold px-3 py-1.5 transition shrink-0"
                      >
                        <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                        Choose Images
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {form.previews.map((img, idx) => (
                      <div
                        key={img.id}
                        className="group relative overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm"
                      >
                        <div className="relative aspect-[4/3] w-full bg-[#FFF7F7]">
                          <img
                            src={img.dataUrl}
                            alt={`Property preview ${idx + 1}: ${img.name}`}
                            className="h-full w-full object-cover"
                          />
                          {idx === 0 && (
                            <span className="absolute left-2 top-2 rounded-md bg-[#DC2626] px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                              Cover
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(img.id)}
                            aria-label={`Remove ${img.name}`}
                            title="Remove image"
                            className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#DC2626] border border-[#FEE2E2] shadow-sm hover:bg-[#DC2626] hover:text-white transition"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between gap-1 px-2.5 py-1.5 border-t border-[#E5E7EB] text-[11px]">
                          <span className="truncate font-medium text-[#1F2937]" title={img.name}>
                            {img.name}
                          </span>
                          <span className="shrink-0 text-[#6B7280]">{img.sizeLabel}</span>
                        </div>
                      </div>
                    ))}

                    {form.previews.length < MAX_PROPERTY_IMAGES && (
                      <button
                        type="button"
                        onClick={openFilePicker}
                        disabled={isProcessingImages}
                        className="flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-[#FCA5A5] bg-white hover:bg-[#FEF2F2] hover:border-[#DC2626] aspect-[4/3] p-3 text-center transition"
                      >
                        <UploadCloud className="h-6 w-6 text-[#DC2626]" aria-hidden="true" />
                        <span className="text-xs font-semibold text-[#1F2937]">Add More</span>
                        <span className="text-[10px] text-[#6B7280]">
                          {MAX_PROPERTY_IMAGES - form.previews.length} remaining
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {imageErrors.length > 0 && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#FEF2F2] border border-[#EF4444]/60 text-[#B91C1C] px-3.5 py-2.5 text-xs space-y-1"
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Some files could not be added:</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-0.5 font-medium">
                    {imageErrors.map((msg, idx) => (
                      <li key={idx}>{msg}</li>
                    ))}
                  </ul>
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
                disabled={isProcessingImages || submitted}
                className="prop-btn-primary px-5 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold transition disabled:opacity-60"
              >
                {isProcessingImages ? "Preparing Images..." : "Save Listing"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
