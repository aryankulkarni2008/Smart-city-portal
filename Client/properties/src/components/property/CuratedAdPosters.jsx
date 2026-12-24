import React from "react";
import { ShieldCheck, ArrowUpRight, Sparkles } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { CURATED_ADVERTISEMENTS } from "../../data/ahilyanagarPropertyData";
import { getPropertyCategoryPath } from "../../utils/propertyRoutes";

export default function CuratedAdPosters({ properties, onViewDetails }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleViewProperty = (ad) => {
    const matched = properties.find((p) => p.id === ad.propertyId);
    if (matched) {
      onViewDetails(matched);
    } else {
      navigate(getPropertyCategoryPath(ad.categoryId, location.pathname));
    }
  };

  return (
    <section className="my-12">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DC2626] bg-[#FEF2F2] border border-[#FEE2E2] px-3 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Featured &amp; Verified Showcase
          </span>
          <h2 className="text-2xl font-bold text-[#1F2937]">
            Curated &amp; MahaRERA Verified Property Posters
          </h2>
          <p className="text-sm text-[#6B7280] mt-1">
            Promotional highlights backed by MahaRERA registered real estate advisors in Ahilyanagar.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CURATED_ADVERTISEMENTS.map((ad) => (
          <div
            key={ad.id}
            className="group relative rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 overflow-hidden bg-[#1F2937]">
                <img
                  src={ad.image}
                  alt={ad.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-95"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-[#DC2626] text-white text-[11px] font-bold px-2.5 py-1 rounded-md shadow">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {ad.badge}
                </span>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-xs font-semibold text-white/90">{ad.priceLabel}</p>
                  <h3 className="text-base font-extrabold leading-snug">{ad.title}</h3>
                </div>
              </div>

              <div className="p-4 space-y-2">
                <p className="text-xs font-semibold text-[#1F2937]">{ad.subtitle}</p>
                <p className="text-xs text-[#6B7280] leading-relaxed">{ad.highlight}</p>
                <div className="rounded-lg bg-[#FFF7F7] border border-[#FEE2E2] p-2.5 text-[11px]">
                  <p className="font-semibold text-[#1F2937] truncate">{ad.advisor}</p>
                  <p className="text-[#DC2626] font-bold mt-0.5">MahaRERA: {ad.mahareraRef}</p>
                </div>
              </div>
            </div>

            <div className="px-4 pb-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleViewProperty(ad)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold py-2.5 transition"
              >
                View Details
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigate(getPropertyCategoryPath(ad.categoryId, location.pathname))}
                className="rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] border border-[#FEE2E2] text-xs font-semibold px-3 py-2.5 transition"
              >
                Explore
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
