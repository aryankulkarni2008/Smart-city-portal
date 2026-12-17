import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import CategoryListingCard from "../components/CategoryListingCard";
import { CATEGORY_ICON_MAP } from "../components/EducationCategoryCard";
import EducationSearchBar from "../components/EducationSearchBar";
import { CATEGORY_DATA_MAP, EDUCATION_CATEGORIES } from "../data/educationDirectory";

export default function InstitutionListingPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const catObj = EDUCATION_CATEGORIES.find((c) => c.slug === category) || {
    name: category?.replace(/-/g, " ") || "Institutions",
    description: "Filtered education listings in Ahilyanagar.",
    iconKey: "graduation",
  };

  const categoryData = CATEGORY_DATA_MAP[category];
  const Icon = CATEGORY_ICON_MAP[catObj.iconKey];
  const q = query.trim().toLowerCase();

  const matchesQuery = (item) => {
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      (item.type && item.type.toLowerCase().includes(q)) ||
      (item.address && item.address.toLowerCase().includes(q)) ||
      (item.description && item.description.toLowerCase().includes(q))
    );
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white text-[#1F2937] space-y-6">
      <button
        type="button"
        onClick={() => navigate("/education")}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:underline cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Education &amp; Schools
      </button>

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">{catObj.name}</h1>
        <p className="text-sm text-[#6B7280] mt-1">{catObj.description}</p>
      </div>

      <div className="max-w-xl">
        <EducationSearchBar value={query} onChange={setQuery} />
      </div>

      {!categoryData ? (
        <div className="bg-[#FFF7F7] border border-[#FEE2E2] rounded-2xl p-8 text-center text-sm text-[#6B7280]">
          No institutions currently listed under {catObj.name}.
        </div>
      ) : categoryData.groups ? (
        <div className="space-y-8">
          {categoryData.groups.map((group) => {
            const filtered = group.items.filter(matchesQuery);
            if (filtered.length === 0) return null;
            return (
              <div key={group.title} className="space-y-3">
                <div>
                  <h2 className="text-lg font-bold text-[#1F2937] border-l-4 border-[#DC2626] pl-3">
                    {group.title}
                  </h2>
                  {group.intro && (
                    <p className="text-xs sm:text-sm text-[#6B7280] mt-1 pl-4">{group.intro}</p>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filtered.map((item) => (
                    <CategoryListingCard key={item.id} item={item} icon={Icon} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        (() => {
          const filtered = categoryData.items.filter(matchesQuery);
          return filtered.length === 0 ? (
            <div className="bg-[#FFF7F7] border border-[#FEE2E2] rounded-2xl p-8 text-center text-sm text-[#6B7280]">
              No matching institutions found under {catObj.name}.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <CategoryListingCard key={item.id} item={item} icon={Icon} />
              ))}
            </div>
          );
        })()
      )}
    </main>
  );
}
