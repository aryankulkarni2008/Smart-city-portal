// Client/src/components/property/CategoryDirectoryGrid.jsx
import React from "react";
import { ArrowRight } from "lucide-react";

export default function CategoryDirectoryGrid({ categories, countsByCategory, activeCategory, onSelectCategory }) {
  return (
    <section className="mb-10">
      <p className="text-sm text-[#6B7280] mb-2">
        Ahilyanagar Smart City Housing & Property Directory — browse residential, commercial, land, PG/hostel, and MahaRERA agent records.
      </p>
      <h2 className="text-2xl font-bold text-[#1F2937] mb-5">
        All Property Services &amp; Categories
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {categories.map((cat) => {
          const count = countsByCategory[cat.id] ?? 0;
          const isSelected = activeCategory === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`cursor-pointer rounded-xl bg-white border transition-all overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md ${
                isSelected ? "border-[#DC2626] ring-2 ring-[#FEE2E2]" : "border-[#E5E7EB]"
              }`}
            >
              <div>
                <div className="h-40 w-full overflow-hidden bg-[#FFF7F7] relative">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-3 right-3 bg-white/95 text-[#1F2937] text-xs font-bold px-2.5 py-1 rounded-full border border-[#E5E7EB]">
                    {count} {count === 1 ? "Listing" : "Listings"}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-[#1F2937]">{cat.title}</h3>
                  <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">{cat.description}</p>
                </div>
              </div>

              <div className="px-4 pb-4">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectCategory(cat.id);
                  }}
                  className="prop-btn-primary w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold py-2.5 transition"
                >
                  Explore
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}