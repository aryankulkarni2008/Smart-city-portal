import React from "react";
import { GraduationCap, School, Building2, BookOpen } from "lucide-react";

export default function EducationHero({ institutions = [] }) {
  const schoolCount = institutions.filter(
    (i) =>
      ["Government Schools", "Private Schools"].includes(i.category) ||
      ["Government Schools", "Private Schools"].includes(i.institutionType)
  ).length;

  const collegeCount = institutions.filter(
    (i) =>
      [
        "Colleges",
        "Engineering Colleges",
        "Polytechnic Colleges",
        "B.Sc. Colleges",
        "Universities",
      ].includes(i.category) ||
      [
        "Colleges",
        "Engineering Colleges",
        "Polytechnic Colleges",
        "B.Sc. Colleges",
        "Universities",
      ].includes(i.institutionType)
  ).length;

  const totalCount = institutions.length;

  return (
    <section className="bg-[#FEF2F2] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E7EB] text-xs font-semibold text-[#B91C1C]">
            <GraduationCap className="w-4 h-4 text-[#DC2626]" />
            Ahilyanagar Smart City Education Portal
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight">
            Discover, Learn &amp; Grow
          </h1>
          <p className="text-sm sm:text-base text-[#6B7280] max-w-2xl">
            Explore schools, colleges, coaching institutes and educational opportunities in Ahilyanagar. Find the right place to build your future.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium text-[#1F2937]">
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-[#E5E7EB]">
              <BookOpen className="w-4 h-4 text-[#DC2626]" />
              17 Learning Categories
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-[#E5E7EB]">
              <GraduationCap className="w-4 h-4 text-[#DC2626]" />
              Courses &amp; Admissions
            </span>
          </div>
        </div>

        <aside
          aria-label="Loaded Institution Statistics"
          className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#1F2937] uppercase tracking-wider">
              Loaded Dataset Counts
            </h2>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FEF2F2] text-[#B91C1C]">
              Client State
            </span>
          </div>

          {totalCount === 0 ? (
            <p className="text-sm text-[#6B7280] py-4">
              No institution records available in the loaded dataset yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-[#FFF7F7] border border-[#FEE2E2]">
                <School className="w-5 h-5 text-[#DC2626] mb-1.5" />
                <div className="text-2xl font-extrabold text-[#1F2937]">{schoolCount}</div>
                <div className="text-xs text-[#6B7280]">Total Schools</div>
              </div>
              <div className="p-4 rounded-xl bg-[#FFF7F7] border border-[#FEE2E2]">
                <GraduationCap className="w-5 h-5 text-[#DC2626] mb-1.5" />
                <div className="text-2xl font-extrabold text-[#1F2937]">{collegeCount}</div>
                <div className="text-xs text-[#6B7280]">Total Colleges</div>
              </div>
              <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/20">
                <Building2 className="w-5 h-5 text-[#DC2626] mb-1.5" />
                <div className="text-2xl font-extrabold text-[#DC2626]">{totalCount}</div>
                <div className="text-xs text-[#1F2937] font-medium">Total Institutions</div>
              </div>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}