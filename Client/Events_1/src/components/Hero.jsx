import React from "react";
import { Search, RotateCcw } from "lucide-react";

const MONTHS = [
  "All Months",
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function Hero({
  searchQuery,
  setSearchQuery,
  selectedMonth,
  setSelectedMonth,
  selectedYear,
  setSelectedYear,
  onClearFilters,
}) {
  return (
    <section className="relative bg-gradient-to-br from-[#FEF2F2] via-white to-[#FFF7F7] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-3xl">
          <span className="inline-block bg-[#FEE2E2] text-[#DC2626] text-xs font-semibold px-3 py-1 rounded-full mb-3">
            Ahilyanagar Smart City Civic & Cultural Calendar
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1F2937] tracking-tight">
            What&apos;s Happening in Ahilyanagar?
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#6B7280]">
            Discover festivals, cultural celebrations, public gatherings, competitions and exciting events happening across Ahilyanagar.
          </p>
        </div>

        <div className="mt-8 bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-5 h-5 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events, festivals, locations or activities..."
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#E5E7EB] text-sm text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                aria-label="Filter by Month"
                className="w-full py-3 px-3 rounded-xl border border-[#E5E7EB] text-sm text-[#1F2937] bg-white focus:outline-none focus:border-[#DC2626]"
              >
                {MONTHS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                aria-label="Filter by Year"
                className="w-full py-3 px-3 rounded-xl border border-[#E5E7EB] text-sm text-[#1F2937] bg-white focus:outline-none focus:border-[#DC2626]"
              >
                <option value="All Years">All Years</option>
                <option value="2026">2026</option>
                <option value="2027">2027</option>
              </select>
            </div>

            <div className="md:col-span-1 flex">
              <button
                type="button"
                onClick={onClearFilters}
                title="Clear filters"
                className="w-full py-3 px-3 rounded-xl border border-[#FEE2E2] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center gap-1 text-sm font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="md:hidden">Clear Filters</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}