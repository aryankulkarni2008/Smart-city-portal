import React, { useState } from "react";
import { Hospital, Flame, Navigation, Eye, X } from "lucide-react";
import {
  CIVIL_HOSPITAL,
  SAVEDI_FIRE_SUBSTATION,
  getGoogleMapsSearchUrl,
} from "../data/emergencyDirectory";

export default function NearMeSection() {
  const [selectedFacility, setSelectedFacility] = useState(null);

  return (
    <section aria-labelledby="near-me-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h2 id="near-me-heading" className="text-xl font-bold text-[#1F2937]">
          Emergency Services Near Me
        </h2>
        <p className="text-sm text-[#6B7280]">
          Key civic hospital and fire substation references in Ahilyanagar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="group bg-white border border-[#E5E7EB] hover:border-[#DC2626]/50 hover:shadow-md transition-all duration-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="emergency-icon-badge p-2.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/15 text-[#DC2626] shrink-0">
                <Hospital className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-bold text-base text-[#1F2937]">{CIVIL_HOSPITAL.name}</h3>
            </div>
            <p className="text-sm text-[#6B7280] mb-2">{CIVIL_HOSPITAL.address}</p>
            <p className="text-sm font-medium text-[#1F2937]">Phone: {CIVIL_HOSPITAL.phone}</p>
          </div>

          <div className="mt-5 flex flex-wrap items-stretch gap-3">
            <a
              href={getGoogleMapsSearchUrl(`${CIVIL_HOSPITAL.name} ${CIVIL_HOSPITAL.address}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="emergency-btn-primary inline-flex min-h-[42px] items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold whitespace-nowrap relative z-10"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Directions</span>
            </a>
            <button
              type="button"
              onClick={() => setSelectedFacility(CIVIL_HOSPITAL)}
              className="emergency-btn-outline inline-flex min-h-[42px] items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#FEF2F2] text-[#1F2937] text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View Details</span>
            </button>
          </div>
        </div>

        <div className="group bg-white border border-[#E5E7EB] hover:border-[#DC2626]/50 hover:shadow-md transition-all duration-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="emergency-icon-badge p-2.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/15 text-[#DC2626] shrink-0">
                <Flame className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-bold text-base text-[#1F2937]">{SAVEDI_FIRE_SUBSTATION.name}</h3>
            </div>
            <p className="text-sm text-[#6B7280] mb-2">
              Address: {SAVEDI_FIRE_SUBSTATION.address}
            </p>
            <p className="text-sm font-medium text-[#B91C1C]">
              Contact: {SAVEDI_FIRE_SUBSTATION.phone}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-stretch gap-3">
            <button
              type="button"
              onClick={() => setSelectedFacility(SAVEDI_FIRE_SUBSTATION)}
              className="emergency-btn-outline inline-flex min-h-[42px] items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#FEF2F2] text-[#1F2937] text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View Details</span>
            </button>
          </div>
        </div>
      </div>

      {selectedFacility && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-bold text-lg text-[#1F2937]">{selectedFacility.name}</h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedFacility(null)}
                className="emergency-icon-action text-[#6B7280] hover:text-[#DC2626] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#1F2937] mb-2">
              <strong>Address:</strong> {selectedFacility.address}
            </p>
            <p className="text-sm text-[#1F2937] mb-5">
              <strong>Contact:</strong> {selectedFacility.phone}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedFacility(null)}
                className="emergency-btn-primary inline-flex min-h-[40px] items-center justify-center px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}