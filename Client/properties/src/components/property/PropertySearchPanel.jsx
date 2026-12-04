import React, { useState, useRef, useEffect } from "react";
import { MapPin, Search, RotateCcw, ChevronDown, SlidersHorizontal } from "lucide-react";
import { AHILYANAGAR_LOCALITIES, formatINR, getPropertyTypeOptions } from "../../data/ahilyanagarPropertyData";

const LISTING_TYPES = ["Rent", "Buy / Sale", "PG / Hostel", "Commercial", "Plots / Land"];
const BHK_OPTIONS = ["1 BHK", "2 BHK", "3 BHK", "4+ BHK"];
const PLOT_SIZE_OPTIONS = ["Any Plot Size", "Under 2,000 sq. ft.", "2,000 – 5,000 sq. ft.", "5,000+ sq. ft."];
const LAND_TYPE_OPTIONS = [
  "All Land Types",
  "NA Plot",
  "Farmhouse / NA Plot",
  "Commercial / Storage Land",
  "Industrial / Logistics Land",
];

const BUDGET_STEPS = [
  0, 5000, 10000, 15000, 25000, 50000, 100000, 200000,
  2500000, 5000000, 7500000, 10000000, 15000000, 25000000, 35000000,
];

function getStepIndex(value, isMax = false) {
  if (isMax && (value === Infinity || value === undefined)) return BUDGET_STEPS.length - 1;
  const idx = BUDGET_STEPS.findIndex((s) => s >= value);
  return idx === -1 ? BUDGET_STEPS.length - 1 : idx;
}

export default function PropertySearchPanel({ filters, onChangeFilters, onSearch, onClear }) {
  const [localityMenuOpen, setLocalityMenuOpen] = useState(false);
  const localityRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (localityRef.current && !localityRef.current.contains(e.target)) {
        setLocalityMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const isLandMode =
    filters.listingType === "Plots / Land" ||
    ["Residential Plot", "NA Plot", "Agricultural Land", "Farmhouse Land"].includes(filters.propertyType);

  const showBhkFilter = !isLandMode && filters.listingType !== "PG / Hostel" && filters.listingType !== "Commercial";
  const propertyTypeOptions = getPropertyTypeOptions(filters.listingType);

  const minIdx = getStepIndex(filters.minBudget, false);
  const maxIdx = getStepIndex(filters.maxBudget, true);

  const handleListingTypeClick = (type) => {
    const nextType = filters.listingType === type ? "" : type;
    onChangeFilters({
      ...filters,
      listingType: nextType,
      propertyType: "",
      bhk: "",
      plotSizeRange: "Any Plot Size",
      landType: "All Land Types",
    });
  };

  const handleMinSlider = (idx) => {
    const clampedIdx = Math.min(idx, maxIdx);
    onChangeFilters({ ...filters, minBudget: BUDGET_STEPS[clampedIdx] });
  };

  const handleMaxSlider = (idx) => {
    const clampedIdx = Math.max(idx, minIdx);
    const nextVal = clampedIdx === BUDGET_STEPS.length - 1 ? Infinity : BUDGET_STEPS[clampedIdx];
    onChangeFilters({ ...filters, maxBudget: nextVal });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-[#E5E7EB] p-5 md:p-7">
      {/* Row 1: Listing Type Buttons */}
      <div className="mb-5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-2.5">
          Listing Type
        </label>
        <div className="flex flex-wrap gap-2.5">
          {LISTING_TYPES.map((type) => {
            const active = filters.listingType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => handleListingTypeClick(type)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all border ${
                  active
                    ? "bg-[#DC2626] text-white border-[#DC2626] shadow-sm"
                    : "bg-[#FFF7F7] text-[#1F2937] border-[#FEE2E2] hover:bg-[#FEF2F2] hover:border-[#EF4444]"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2: Dynamic Property Type + Selectable Locality */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
            Property Type
          </label>
          <select
            value={filters.propertyType}
            onChange={(e) => onChangeFilters({ ...filters, propertyType: e.target.value })}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
          >
            <option value="">All Property Types</option>
            {propertyTypeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Selectable Locality Control */}
        <div className="relative" ref={localityRef}>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
            Location / Locality in Ahilyanagar
          </label>
          <button
            type="button"
            onClick={() => setLocalityMenuOpen((prev) => !prev)}
            className="w-full flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-[#FFF7F7] hover:bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#1F2937] transition"
          >
            <span className="flex items-center gap-2 truncate">
              <MapPin className="w-4 h-4 text-[#DC2626] shrink-0" />
              <span className="text-[#6B7280] text-xs">Locality:</span>
              <span className="font-semibold text-[#1F2937] truncate">
                {filters.locality || "All Ahilyanagar Localities"}
              </span>
            </span>
            <ChevronDown className="w-4 h-4 text-[#6B7280] shrink-0" />
          </button>

          {localityMenuOpen && (
            <div className="absolute z-30 mt-1.5 w-full rounded-xl bg-white border border-[#E5E7EB] shadow-xl p-3 max-h-64 overflow-y-auto">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E5E7EB]">
                <span className="text-xs font-semibold text-[#1F2937]">Choose Ahilyanagar Locality</span>
                {filters.locality && (
                  <button
                    type="button"
                    onClick={() => {
                      onChangeFilters({ ...filters, locality: "" });
                      setLocalityMenuOpen(false);
                    }}
                    className="text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C]"
                  >
                    Reset Locality
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {AHILYANAGAR_LOCALITIES.map((loc) => {
                  const selected = filters.locality === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => {
                        onChangeFilters({ ...filters, locality: loc });
                        setLocalityMenuOpen(false);
                      }}
                      className={`text-left px-2.5 py-1.5 rounded-md text-xs font-medium transition ${
                        selected
                          ? "bg-[#DC2626] text-white"
                          : "text-[#1F2937] hover:bg-[#FEF2F2]"
                      }`}
                    >
                      {loc}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Row 3: Budget Range Slider + Min/Max Selectors */}
      <div className="mb-5 rounded-xl bg-[#FFF7F7] border border-[#FEE2E2] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#DC2626]" />
            Budget Range
          </span>
          <span className="text-xs font-bold text-[#DC2626]">
            {filters.minBudget === 0 ? "₹0" : formatINR(filters.minBudget)} —{" "}
            {filters.maxBudget === Infinity ? "No Max" : formatINR(filters.maxBudget)}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#6B7280] mb-1">
              Minimum Budget
            </label>
            <input
              type="range"
              min={0}
              max={BUDGET_STEPS.length - 1}
              value={minIdx}
              onChange={(e) => handleMinSlider(Number(e.target.value))}
              className="w-full accent-[#DC2626] cursor-pointer mb-2"
              aria-label="Minimum budget slider"
            />
            <select
              value={filters.minBudget}
              onChange={(e) => onChangeFilters({ ...filters, minBudget: Number(e.target.value) })}
              className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-medium text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
            >
              {BUDGET_STEPS.map((amt) => (
                <option key={`min-${amt}`} value={amt}>
                  {amt === 0 ? "₹0 (Any Min)" : formatINR(amt)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#6B7280] mb-1">
              Maximum Budget
            </label>
            <input
              type="range"
              min={0}
              max={BUDGET_STEPS.length - 1}
              value={maxIdx}
              onChange={(e) => handleMaxSlider(Number(e.target.value))}
              className="w-full accent-[#DC2626] cursor-pointer mb-2"
              aria-label="Maximum budget slider"
            />
            <select
              value={filters.maxBudget}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  maxBudget: e.target.value === "Infinity" ? Infinity : Number(e.target.value),
                })
              }
              className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-medium text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
            >
              <option value={Infinity}>No Maximum Budget</option>
              {BUDGET_STEPS.filter((amt) => amt > 0).map((amt) => (
                <option key={`max-${amt}`} value={amt}>
                  {formatINR(amt)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Row 4: Configuration (BHK) OR Land/Plot Filters */}
      <div className="mb-6">
        {isLandMode ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                Plot Size
              </label>
              <select
                value={filters.plotSizeRange}
                onChange={(e) => onChangeFilters({ ...filters, plotSizeRange: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
              >
                {PLOT_SIZE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
                Land Classification
              </label>
              <select
                value={filters.landType}
                onChange={(e) => onChangeFilters({ ...filters, landType: e.target.value })}
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
              >
                {LAND_TYPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : showBhkFilter ? (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-2">
              Configuration
            </label>
            <div className="flex flex-wrap gap-2">
              {BHK_OPTIONS.map((bhk) => {
                const selected = filters.bhk === bhk;
                return (
                  <button
                    key={bhk}
                    type="button"
                    onClick={() => onChangeFilters({ ...filters, bhk: selected ? "" : bhk })}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      selected
                        ? "bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]"
                        : "bg-white text-[#1F2937] border-[#E5E7EB] hover:bg-[#FFF7F7]"
                    }`}
                  >
                    {bhk}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onSearch}
          className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-6 py-3 text-sm shadow-sm transition"
        >
          <Search className="w-4 h-4" />
          Search Properties
        </button>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-2 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] font-semibold px-4 py-3 text-sm border border-[#FEE2E2] transition"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Filters
        </button>
      </div>
    </div>
  );
}
