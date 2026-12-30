import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Ambulance, Droplets, Shield, Cross } from "lucide-react";
import { CATEGORY_POSTERS } from "../data/emergencyDirectory";

const FALLBACK_ICONS = {
  ambulances: Ambulance,
  "blood-banks": Droplets,
  "police-stations": Shield,
  "medical-services": Cross,
};

export default function CategoryPosters() {
  const navigate = useNavigate();
  const [failedImages, setFailedImages] = useState({});

  const handleImageError = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section aria-labelledby="service-categories-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h2 id="service-categories-heading" className="text-xl font-bold text-[#1F2937]">
          Emergency Service Categories
        </h2>
        <p className="text-sm text-[#6B7280]">
          Browse specialized emergency directories across Ahilyanagar.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CATEGORY_POSTERS.map((poster) => {
          const FallbackIcon = FALLBACK_ICONS[poster.id] || Cross;
          const hasFailed = Boolean(failedImages[poster.id]);

          return (
            <article
              key={poster.id}
              onClick={() => navigate(poster.route)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  navigate(poster.route);
                }
              }}
              tabIndex={0}
              role="button"
              className="group bg-white border border-[#E5E7EB] hover:border-[#DC2626] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="h-40 w-full overflow-hidden bg-[#FEF2F2]">
                  {hasFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#B91C1C] px-4 text-center">
                      <span className="emergency-icon-badge p-3 rounded-2xl bg-white/90 border border-[#DC2626]/20 shadow-xs">
                        <FallbackIcon className="w-8 h-8" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold">{poster.title}</span>
                    </div>
                  ) : (
                    <img
                      src={poster.image}
                      alt={poster.title}
                      onError={() => handleImageError(poster.id)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-base text-[#1F2937] group-hover:text-[#DC2626] transition-colors">
                    {poster.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] mt-1.5">{poster.description}</p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <span className="inline-flex min-h-[40px] items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#DC2626] group-hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors duration-200 whitespace-nowrap">
                  <span>View Services</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}