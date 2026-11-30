import React from "react";
import {
  Building,
  Phone,
  Mail,
  Globe,
  ExternalLink,
  BookOpen,
  FlaskConical,
  Library,
  Trophy,
  Briefcase,
  BedDouble,
} from "lucide-react";
import { GOVERNMENT_POLYTECHNIC_DATA } from "../data/educationDirectory";

const FACILITY_ICONS = [
  FlaskConical,
  Library,
  Trophy,
  Briefcase,
  BedDouble,
  BedDouble,
];

export default function GovernmentPolytechnicFeatured({ onExploreCourses }) {
  const gp = GOVERNMENT_POLYTECHNIC_DATA;

  return (
    <section aria-labelledby="gp-featured-heading" className="bg-[#FFF7F7] border-y border-[#FEE2E2] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-[#DC2626] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/15">
                <Building className="w-3.5 h-3.5" />
                Est. {gp.establishedYear} • {gp.campusSize}
              </span>
              <h2 id="gp-featured-heading" className="text-2xl sm:text-3xl font-extrabold">
                {gp.institutionName}
              </h2>
              <p className="text-sm sm:text-base font-medium text-[#FEF2F2]">
                Building Technical Skills. Shaping Future Engineers.
              </p>
              <p className="text-xs sm:text-sm text-red-50 leading-relaxed">{gp.description}</p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/20 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onExploreCourses}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#DC2626] hover:bg-[#FEF2F2] text-sm font-bold cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Explore Courses
              </button>
              <a
                href={gp.admissionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white border border-white/25 text-sm font-bold"
              >
                Admission Information 2026–27
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-5 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className="font-bold text-[#1F2937] mb-1.5">Location &amp; Contact</h3>
                <p className="text-xs text-[#6B7280] mb-2">{gp.address}</p>
                <p className="text-xs text-[#1F2937] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#DC2626]" />
                  <a href={`tel:${gp.contactNumber}`} className="font-semibold hover:text-[#DC2626]">
                    {gp.contactNumber}
                  </a>
                </p>
                <p className="text-xs text-[#1F2937] flex items-center gap-1.5 mt-1">
                  <Mail className="w-3.5 h-3.5 text-[#DC2626]" />
                  <a href={`mailto:${gp.email}`} className="hover:text-[#DC2626]">
                    {gp.email}
                  </a>
                </p>
                <p className="text-xs text-[#1F2937] flex items-center gap-1.5 mt-1">
                  <Globe className="w-3.5 h-3.5 text-[#DC2626]" />
                  <a
                    href={gp.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#DC2626] font-semibold hover:underline"
                  >
                    Official Website
                  </a>
                </p>
              </div>

              <div>
                <h3 className="font-bold text-[#1F2937] mb-1.5">Admissions Overview</h3>
                <ul className="text-xs text-[#6B7280] space-y-1">
                  <li><strong className="text-[#1F2937]">Eligibility:</strong> {gp.admissionSummary.eligibility}</li>
                  <li><strong className="text-[#1F2937]">Duration:</strong> {gp.admissionSummary.duration}</li>
                  <li><strong className="text-[#1F2937]">Process:</strong> {gp.admissionSummary.process}</li>
                  <li><strong className="text-[#1F2937]">Scholarships:</strong> {gp.admissionSummary.scholarships}</li>
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5E7EB]">
              <h3 className="font-bold text-[#1F2937] mb-2 text-xs uppercase tracking-wider">
                Recruiter Highlights (Reference Only – Placement Not Guaranteed)
              </h3>
              <div className="flex flex-wrap gap-2">
                {gp.recruiters.map((rec) => (
                  <span
                    key={rec}
                    className="px-3 py-1 rounded-lg bg-[#FEF2F2] text-[#1F2937] border border-[#FEE2E2] text-xs font-semibold"
                  >
                    {rec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="text-lg font-bold text-[#1F2937]">
              3-Year Full-Time Diploma Programs (After Class 10 / SSC)
            </h3>
            <span className="text-xs font-semibold text-[#B91C1C]">
              Total Stated Intake: ~{gp.totalApproximateIntake} Seats Across 8 Branches
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {gp.branches.map((branch) => (
              <div
                key={branch.name}
                className="bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-xs flex items-center justify-between gap-2"
              >
                <span className="text-xs sm:text-sm font-bold text-[#1F2937]">{branch.name}</span>
                <span className="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#DC2626]">
                  {branch.intake} Seats
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-[#1F2937] mb-4">Campus Facilities</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {gp.facilities.map((facility, idx) => {
              const IconComp = FACILITY_ICONS[idx % FACILITY_ICONS.length];
              return (
                <div
                  key={facility}
                  className="bg-white border border-[#E5E7EB] rounded-xl p-3.5 text-center shadow-xs"
                >
                  <IconComp className="w-5 h-5 text-[#DC2626] mx-auto mb-1.5" />
                  <div className="text-xs font-semibold text-[#1F2937]">{facility}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}