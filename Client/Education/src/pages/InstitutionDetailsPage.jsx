import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Phone, Globe, MapPin } from "lucide-react";
import { INITIAL_INSTITUTIONS } from "../data/educationDirectory";

const na = (val) => (val && String(val).trim() ? val : "Information not available");

export default function InstitutionDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const inst =
    location.state?.institution ||
    INITIAL_INSTITUTIONS.find((i) => i._id === id) ||
    INITIAL_INSTITUTIONS[0];

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white text-[#1F2937] space-y-6">
      <button
        type="button"
        onClick={() => navigate("/education")}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:underline cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Education &amp; Schools
      </button>

      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-5 text-sm">
        <div>
          <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FEF2F2] text-[#B91C1C] mb-1.5">
            {na(inst.category)}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">{na(inst.institutionName)}</h1>
          <p className="text-sm text-[#6B7280] mt-2">{na(inst.description)}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#E5E7EB]">
          <div className="space-y-2">
            <h2 className="font-bold text-[#1F2937]">Location &amp; Contact</h2>
            <p className="flex items-start gap-1.5 text-[#6B7280]">
              <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
              <span>{na(inst.address)}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-[#DC2626]" />
              <span>{na(inst.contactNumber)}</span>
            </p>
            <p><strong>Email:</strong> {na(inst.email)}</p>
            {inst.website ? (
              <a
                href={inst.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#DC2626] font-semibold hover:underline"
              >
                <Globe className="w-4 h-4" />
                Official Website
              </a>
            ) : (
              <p><strong>Website:</strong> Information not available</p>
            )}
          </div>

          <div className="space-y-2">
            <h2 className="font-bold text-[#1F2937]">Admissions, Courses &amp; Fees</h2>
            <p><strong>Admission Procedure:</strong> {na(inst.admissionInformation)}</p>
            <p><strong>Fees Information:</strong> {na(inst.feesInformation)}</p>
            <p>
              <strong>Courses Offered:</strong>{" "}
              {Array.isArray(inst.courses) && inst.courses.length > 0
                ? inst.courses.join(", ")
                : "Information not available"}
            </p>
            <p>
              <strong>Facilities:</strong>{" "}
              {Array.isArray(inst.facilities) && inst.facilities.length > 0
                ? inst.facilities.join(", ")
                : "Information not available"}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}