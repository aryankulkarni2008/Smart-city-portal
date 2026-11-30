import React from "react";
import { Search } from "lucide-react";

export default function EducationSearchBar({ value, onChange }) {
  return (
    <div className="relative w-full">
      <Search className="w-5 h-5 text-[#6B7280] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search schools, colleges, courses, institutes or locations..."
        aria-label="Search schools, colleges, courses, institutes or locations"
        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-[#E5E7EB] text-sm sm:text-base text-[#1F2937] placeholder:text-[#6B7280] shadow-xs focus:outline-none focus:border-[#DC2626]"
      />
    </div>
  );
}