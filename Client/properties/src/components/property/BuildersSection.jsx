import React from "react";
import { Hammer, ArrowRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import BuilderCard from "./BuilderCard";
import { getPropertyCategoryPath } from "../../utils/propertyRoutes";

export default function BuildersSection({ builders }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <section className="my-12">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DC2626] bg-[#FEF2F2] border border-[#FEE2E2] px-3 py-1 rounded-full mb-2">
            <Hammer className="w-3.5 h-3.5" />
            Construction Partners
          </span>
          <h2 className="text-2xl font-bold text-[#1F2937]">
            Builders &amp; Construction Services
          </h2>
          <p className="text-sm text-[#6B7280] mt-1">
            Trusted RCC contractors, bungalow builders, and township developers in Ahilyanagar.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate(getPropertyCategoryPath("builders-construction", location.pathname))}
          className="prop-btn-secondary inline-flex items-center gap-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#FEF2F2] text-[#DC2626] hover:text-[#B91C1C] border border-[#DC2626] text-xs font-semibold px-4 py-2.5 transition"
        >
          View All Builders
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {builders.map((builder) => (
          <BuilderCard key={builder.id} builder={builder} />
        ))}
      </div>
    </section>
  );
}
