import React from "react";
import { MapPin, Phone, Globe, Star, Eye } from "lucide-react";

const na = (val) => (val && String(val).trim() ? val : "Information not available");

export default function InstitutionCard({ institution, onViewDetails }) {
  const hasPhone = institution.contactNumber && institution.contactNumber !== "Information not available";
  const hasWebsite = Boolean(institution.website && institution.website.trim());

  return (
    <article className="bg-white border border-[#E5E7EB] hover:border-[#DC2626]/60 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
      <div className="space-y-2.5 text-sm">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FEF2F2] text-[#B91C1C] mb-1">
              {na(institution.category)}
            </span>
            <h3 className="font-bold text-base text-[#1F2937]">{na(institution.institutionName)}</h3>
          </div>
          {typeof institution.rating === "number" && (
            <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#FFF7F7] border border-[#FEE2E2] px-2 py-1 rounded-lg text-[#1F2937] shrink-0">
              <Star className="w-3.5 h-3.5 text-[#DC2626] fill-[#DC2626]" />
              {institution.rating.toFixed(1)} ({institution.reviewCount || 0})
            </span>
          )}
        </div>

        <p className="text-xs text-[#6B7280] flex items-start gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
          <span>{na(institution.address)}</span>
        </p>

        <div className="text-xs text-[#1F2937] space-y-1 pt-1">
          <p><strong>Admissions:</strong> {na(institution.admissionInformation)}</p>
          <p>
            <strong>Courses:</strong>{" "}
            {Array.isArray(institution.courses) && institution.courses.length > 0
              ? institution.courses.slice(0, 3).join(", ")
              : "Information not available"}
          </p>
          <p><strong>Fees:</strong> {na(institution.feesInformation)}</p>
          <p>
            <strong>Scholarships:</strong>{" "}
            {Array.isArray(institution.scholarships) && institution.scholarships.length > 0
              ? institution.scholarships[0]
              : "Information not available"}
          </p>
          <p>
            <strong>Notices:</strong>{" "}
            {Array.isArray(institution.notices) && institution.notices.length > 0
              ? institution.notices[0]
              : "Information not available"}
          </p>
        </div>

        <div className="pt-1 text-xs text-[#1F2937] flex flex-wrap items-center gap-3">
          {hasPhone ? (
            <a
              href={`tel:${institution.contactNumber}`}
              className="inline-flex items-center gap-1 font-semibold text-[#DC2626] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" />
              {institution.contactNumber}
            </a>
          ) : (
            <span className="text-[#6B7280]">Phone: Information not available</span>
          )}

          {institution.email && institution.email !== "Information not available" && (
            <span className="text-[#6B7280]">{institution.email}</span>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onViewDetails(institution)}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          View Details
        </button>

        {hasPhone && (
          <a
            href={`tel:${institution.contactNumber}`}
            className="px-3 py-2 rounded-xl border border-[#E5E7EB] hover:bg-[#FEF2F2] text-xs font-semibold text-[#1F2937]"
          >
            Contact Institution
          </a>
        )}

        {hasWebsite && (
          <a
            href={institution.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] text-xs font-semibold text-[#B91C1C]"
          >
            <Globe className="w-3.5 h-3.5" />
            Visit Website
          </a>
        )}
      </div>
    </article>
  );
}