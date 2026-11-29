import React from "react";
import { RotateCcw } from "lucide-react";

export default function FilterPanel({
  filters,
  onChange,
  onReset,
  localities = [],
}) {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-xs mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 text-sm">
        <div>
          <label className="block text-xs font-medium text-[#6B7280] mb-1">Min Rating</label>
          <select
            value={filters.minRating}
            onChange={(e) => onChange({ ...filters, minRating: e.target.value })}
            className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white text-[#1F2937]"
          >
            <option value="0">All Ratings</option>
            <option value="4.5">4.5+ Stars</option>
            <option value="4.0">4.0+ Stars</option>
            <option value="3.5">3.5+ Stars</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#6B7280] mb-1">Max Starting Fee (₹)</label>
          <select
            value={filters.maxFee}
            onChange={(e) => onChange({ ...filters, maxFee: e.target.value })}
            className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white text-[#1F2937]"
          >
            <option value="">Any Price</option>
            <option value="250">Up to ₹250</option>
            <option value="350">Up to ₹350</option>
            <option value="500">Up to ₹500</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#6B7280] mb-1">Availability</label>
          <select
            value={filters.availability}
            onChange={(e) => onChange({ ...filters, availability: e.target.value })}
            className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white text-[#1F2937]"
          >
            <option value="all">All</option>
            <option value="available">Available Now</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#6B7280] mb-1">Locality</label>
          <select
            value={filters.locality}
            onChange={(e) => onChange({ ...filters, locality: e.target.value })}
            className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white text-[#1F2937]"
          >
            <option value="all">All Localities</option>
            {localities.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#6B7280] mb-1">Sort By</label>
          <select
            value={filters.sortBy}
            onChange={(e) => onChange({ ...filters, sortBy: e.target.value })}
            className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white text-[#1F2937]"
          >
            <option value="rating-desc">Rating: High to Low</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>
      </div>

      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Filters
        </button>
      </div>
    </div>
  );
}