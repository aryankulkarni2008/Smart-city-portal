import React, { useState } from "react";
import { FIRECRACKER_LOCATIONS, INITIAL_DIWALI_MARTS } from "../data/diwaliData";
import { getMapsDirectionsUrl } from "../data/eventsData";
import BackToEventsButton from "../components/BackToEventsButton";
import { MapPin, Star, Plus } from "lucide-react";

const DIWALI_IMAGES = {
  banner:
    "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcR_AXEmMGJlF1UBMxeVLXAo5VM5sTpB99yaRNXIUKT1oF-TwuT8AW9sUsyPbiPGfpAL2ps8q_SK7pVBygs",
  marketStall:
    "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQdcqTrF1kVnnQbwmgSoAQUJPBs1X571iz-l1wU-eZQf42KuEHWr1w7Lvi_0dSSCUCIjNpCgh_z3u48zSA",
  sparklers:
    "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRxxcNCLPPuK0jmnIU4H9lnWHqTE6pyoJfeJ_U0oL74HUS2Yqt6S2sjk9Z0Z1alCj-ontG3UwrWn7jybZY",
  rangoliLights:
    "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcStce_hFHVyaZmxnIJOwcAZLPFLehrjKujcLXp0lMlwIupICn87-OD19YWzuAjXtqIqduoE27PkchIe4Rk",
  streetLights:
    "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTUSvONnBClQCzz0lGIhwHV8Fg0be6M8o4ZDyZXbKkduqcP-R0KOhqZYdrQQpDH1_KehHsiyRKB-OdVCsc",
};

const MART_POOL = [
  DIWALI_IMAGES.marketStall,
  DIWALI_IMAGES.sparklers,
  DIWALI_IMAGES.rangoliLights,
  DIWALI_IMAGES.streetLights,
];

export default function Diwali({ onOpenForm }) {
  const [selectedLocation, setSelectedLocation] = useState("");
  const [draftLocation, setDraftLocation] = useState("");

  const activeLocationObj = selectedLocation
    ? FIRECRACKER_LOCATIONS.find((l) => l.name === selectedLocation)
    : null;

  const matchingMarts = selectedLocation
    ? INITIAL_DIWALI_MARTS.filter((m) => m.locationGroup === selectedLocation)
    : INITIAL_DIWALI_MARTS;

  const handleImgError = (fallbackUrl) => (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallbackUrl;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <BackToEventsButton />
      {/* Banner */}
      <div className="bg-[#FEF2F2] border border-[#FEE2E2] rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="inline-block bg-[#FEE2E2] text-[#DC2626] text-xs font-semibold px-3 py-1 rounded-full">
              Diwali Celebrations &amp; Markets
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] mt-3">
              Diwali Celebrations &amp; Firecracker Markets in Ahilyanagar
            </h1>
            <p className="text-[#6B7280] mt-2 leading-relaxed">
              Explore Diwali celebrations, local markets, community activities and festive events across the city.
            </p>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onOpenForm("Diwali Firecracker Mart")}
              className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Register Your Firecracker Mart</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[220px] bg-[#FEF2F2]">
          <img
            src={DIWALI_IMAGES.banner}
            alt="Diwali oil lamps lit during festival celebration"
            onError={handleImgError(DIWALI_IMAGES.rangoliLights)}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Safety Notice */}
      <div className="bg-[#FFF7F7] border border-[#FEE2E2] rounded-xl p-4 text-xs text-[#1F2937] leading-relaxed">
        <strong>Safety &amp; Licensing Notice:</strong> Fireworks sales and temporary stalls must follow applicable licensing, municipal permissions and safety requirements. Submitting this frontend demo form does not grant approval or authorization.
      </div>

      {/* A. Firecracker Market Locations */}
      <section>
        <h2 className="text-2xl font-bold text-[#1F2937] mb-4">
          Firecracker Market Locations
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {FIRECRACKER_LOCATIONS.map((loc) => {
            const isSelected = draftLocation === loc.name;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setDraftLocation(loc.name)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#DC2626] text-white border-[#DC2626] shadow-sm"
                    : "bg-white text-[#1F2937] border-[#E5E7EB] hover:border-[#DC2626]"
                }`}
              >
                <p className="font-bold text-sm">{loc.name}</p>
                <p
                  className={`text-[11px] mt-1 leading-snug ${
                    isSelected ? "text-red-100" : "text-[#6B7280]"
                  }`}
                >
                  {loc.statusLabel}
                </p>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          <button
            type="button"
            disabled={!draftLocation}
            onClick={() => setSelectedLocation(draftLocation)}
            className="bg-[#DC2626] hover:bg-[#B91C1C] disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-xs font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
          >
            Apply Filter
          </button>
          <button
            type="button"
            onClick={() => {
              setDraftLocation("");
              setSelectedLocation("");
            }}
            className="border border-[#E5E7EB] hover:bg-[#FEF2F2] text-[#1F2937] text-xs font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
          >
            Clear Filter
          </button>
        </div>
      </section>

      {/* B & C. Mart Listings for Selected Location */}
      <section>
        <h2 className="text-xl font-bold text-[#1F2937] mb-2">
          {selectedLocation ? `${selectedLocation} — Market & Store Listings` : "All Market & Store Listings"}
        </h2>
        {activeLocationObj && (
          <p className="text-xs text-[#6B7280] mb-5">{activeLocationObj.note}</p>
        )}

        {matchingMarts.length === 0 ? (
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 text-sm text-[#6B7280]">
            Local market listings will be displayed here when verified information is available.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchingMarts.map((mart, idx) => {
              const cardImg = MART_POOL[idx % MART_POOL.length];
              return (
                <article
                  key={mart.id}
                  className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="h-44 w-full bg-[#FEF2F2] overflow-hidden">
                      <img
                        src={cardImg}
                        alt={mart.name}
                        onError={handleImgError(DIWALI_IMAGES.banner)}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-base text-[#1F2937]">{mart.name}</h3>
                        {mart.rating && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold bg-[#FEF2F2] text-[#DC2626] px-2.5 py-0.5 rounded-full shrink-0">
                            <Star className="w-3 h-3 fill-current" />
                            <span>{mart.rating}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-start gap-1.5 text-xs text-[#6B7280] mt-2">
                        <MapPin className="w-3.5 h-3.5 text-[#DC2626] mt-0.5 shrink-0" />
                        <span>{mart.address}</span>
                      </div>

                      {mart.reportedHours && (
                        <p className="text-xs font-medium text-[#1F2937] mt-1.5">
                          Reported hours: {mart.reportedHours}
                        </p>
                      )}

                      <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
                        {mart.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-2 border-t border-[#E5E7EB]">
                    <a
                      href={getMapsDirectionsUrl(mart.address, mart.name)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center w-full bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] font-semibold text-xs py-2 px-3 rounded-lg transition-colors"
                    >
                      Directions in Google Maps
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}