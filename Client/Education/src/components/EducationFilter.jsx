import React from "react";
import { FILTER_TYPE_OPTIONS } from "../data/educationDirectory";

export default function EducationFilter({ selectedType, onSelectType, sortBy, onSortChange }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mt-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Institution Type Filters">
        {FILTER_TYPE_OPTIONS.map((type) => {
          const active = selectedType === type;
          return (
            <button
              key={type}
              type="button"
              onClick={() => onSelectType(type)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                active
                  ? "bg-[#DC2626] text-white border-[#DC2626]"
                  : "bg-white text-[#1F2937] border-[#E5E7EB] hover:bg-[#FEF2F2]"
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <label htmlFor="edu-sort-select" className="text-xs font-semibold text-[#6B7280]">
          Sort:
        </label>
        <select
          id="edu-sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
        >
          <option value="name-asc">Name A–Z</option>
          <option value="name-desc">Name Z–A</option>
          <option value="rating-desc">Highest Rated</option>
          <option value="recent">Recently Added</option>
        </select>
      </div>
    </div>
  );
}