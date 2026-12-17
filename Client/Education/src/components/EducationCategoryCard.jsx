import React from "react";
import {
  GraduationCap,
  School,
  Building2,
  Cpu,
  Wrench,
  Landmark,
  BookOpen,
  Library,
  LampDesk,
  Monitor,
  Trophy,
  Home,
  ArrowRight,
} from "lucide-react";

export const CATEGORY_ICON_MAP = {
  school: School,
  building: Building2,
  graduation: GraduationCap,
  cpu: Cpu,
  wrench: Wrench,
  landmark: Landmark,
  bookOpen: BookOpen,
  library: Library,
  lampDesk: LampDesk,
  monitor: Monitor,
  trophy: Trophy,
  home: Home,
};

export default function EducationCategoryCard({ category, isSelected, onSelect }) {
  const Icon = CATEGORY_ICON_MAP[category.iconKey] || GraduationCap;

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
      aria-pressed={isSelected}
      className={`group rounded-2xl p-4 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer border ${
        isSelected
          ? "bg-[#FFF7F7] border-[#DC2626] ring-2 ring-[#DC2626]/20"
          : "bg-white border-[#E5E7EB] hover:border-[#DC2626]"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div
            className={`w-10 h-10 rounded-xl transition-colors flex items-center justify-center ${
              isSelected
                ? "bg-[#DC2626] text-white"
                : "bg-[#FEF2F2] text-[#DC2626] group-hover:bg-[#DC2626] group-hover:text-white"
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>
          {typeof category.count === "number" && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#B91C1C]">
              {category.count}
            </span>
          )}
        </div>
        <h3
          className={`text-sm sm:text-base font-bold transition-colors ${
            isSelected ? "text-[#DC2626]" : "text-[#1F2937] group-hover:text-[#DC2626]"
          }`}
        >
          {category.name}
        </h3>
        <p className="text-xs text-[#6B7280] mt-1 line-clamp-2">{category.description}</p>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-semibold text-[#DC2626]">
        <span>{isSelected ? "Viewing" : "Explore"}</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </article>
  );
}
