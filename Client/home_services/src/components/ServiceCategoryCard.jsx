import React from "react";
import { Wrench, ArrowRight } from "lucide-react";

export default function ServiceCategoryCard({ category, providerCount, onSelect }) {
  return (
    <article
      onClick={() => onSelect(category.slug)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(category.slug);
        }
      }}
      tabIndex={0}
      role="button"
      className="group bg-white border border-[#E5E7EB] hover:border-[#DC2626] rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="p-2.5 rounded-xl bg-[#FEF2F2] text-[#DC2626] group-hover:bg-[#DC2626] group-hover:text-white transition-colors">
            <Wrench className="w-5 h-5" />
          </span>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C]">
            {providerCount} Demo Providers
          </span>
        </div>

        <h3 className="text-base font-bold text-[#1F2937] group-hover:text-[#DC2626] transition-colors">
          {category.name}
        </h3>
        <p className="text-xs sm:text-sm text-[#6B7280] mt-1.5 line-clamp-2">
          {category.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
        <span className="text-xs text-[#6B7280]">Verification Pending</span>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DC2626] group-hover:translate-x-0.5 transition-transform">
          View Services <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
}