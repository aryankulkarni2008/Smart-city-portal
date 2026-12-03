import React from "react";
import { useNavigate } from "react-router-dom";
import { CATEGORIES } from "../data/eventsData";
import { Sparkles, ArrowRight } from "lucide-react";

function getCategoryRoute(category) {
  if (category === "Ganesh Festival") return "/ganesh-festival";
  if (category === "Navratri") return "/navratri";
  if (category === "Diwali Events") return "/diwali";
  if (category === "Public Meetings") return "/public-meetings";
  return `/category/${encodeURIComponent(category.toLowerCase().replace(/\s+/g, "-"))}`;
}

export default function CategoryCards({ events }) {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937]">
          Explore Civic &amp; Cultural Events in Ahilyanagar
        </h2>
        <p className="text-[#6B7280] mt-1">
          Find festivals, celebrations, public gatherings, competitions and community activities across the city.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {CATEGORIES.map((cat) => {
          const count = events.filter((e) => e.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => navigate(getCategoryRoute(cat))}
              className="text-left bg-white border border-[#E5E7EB] hover:border-[#DC2626] rounded-xl p-4 shadow-sm hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="w-9 h-9 rounded-lg bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </span>
                <span className="text-xs font-semibold bg-[#FFF7F7] text-[#B91C1C] px-2.5 py-0.5 rounded-full border border-[#FEE2E2]">
                  {count} demo items
                </span>
              </div>
              <h3 className="font-bold text-[#1F2937] group-hover:text-[#DC2626] transition-colors">
                {cat}
              </h3>
              <p className="text-xs text-[#6B7280] mt-1">
                Browse listings &amp; submit sample entry
              </p>
              <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#DC2626]">
                <span>Open Category</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}