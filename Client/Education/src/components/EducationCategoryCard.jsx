import React from "react";
import { GraduationCap, ArrowRight } from "lucide-react";

export default function EducationCategoryCard({ category, onSelect }) {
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
      className="group bg-white border border-[#E5E7EB] hover:border-[#DC2626] rounded-2xl p-4 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer"
    >
      <div>
        <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] text-[#DC2626] group-hover:bg-[#DC2626] group-hover:text-white transition-colors flex items-center justify-center mb-3">
          <GraduationCap className="w-5 h-5" />
        </div>
        <h3 className="text-sm sm:text-base font-bold text-[#1F2937] group-hover:text-[#DC2626] transition-colors">
          {category.name}
        </h3>
        <p className="text-xs text-[#6B7280] mt-1 line-clamp-2">{category.description}</p>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-semibold text-[#DC2626]">
        <span>Explore</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </article>
  );
}