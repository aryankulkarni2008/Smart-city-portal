import React, { useMemo, useState } from "react";
import { X, Search } from "lucide-react";
import EducationCategoryCard, { CATEGORY_ICON_MAP } from "./EducationCategoryCard";
import CategoryListingCard from "./CategoryListingCard";
import { CATEGORY_DATA_MAP, EDUCATION_CATEGORIES } from "../data/educationDirectory";

export default function EducationCategoryGrid({ onSelectCategory }) {
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [panelSearch, setPanelSearch] = useState("");

  const selectedCategory = useMemo(
    () => EDUCATION_CATEGORIES.find((c) => c.slug === selectedSlug) || null,
    [selectedSlug]
  );

  const categoryData = selectedSlug ? CATEGORY_DATA_MAP[selectedSlug] : null;

  const handleSelect = (slug) => {
    if (selectedSlug === slug) {
      setSelectedSlug(null);
      setPanelSearch("");
    } else {
      setSelectedSlug(slug);
      setPanelSearch("");
    }
    if (onSelectCategory) {
      onSelectCategory(slug);
    }
  };

  const q = panelSearch.trim().toLowerCase();

  const matchesQuery = (item) => {
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      (item.type && item.type.toLowerCase().includes(q)) ||
      (item.address && item.address.toLowerCase().includes(q)) ||
      (item.description && item.description.toLowerCase().includes(q))
    );
  };

  const SelectedIcon = selectedCategory
    ? CATEGORY_ICON_MAP[selectedCategory.iconKey]
    : undefined;

  return (
    <section aria-labelledby="edu-categories-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <h2 id="edu-categories-heading" className="text-2xl font-bold text-[#1F2937]">
          Education &amp; Learning Categories
        </h2>
        <p className="text-sm text-[#6B7280] mt-1">
          Explore educational institutions and learning opportunities available across Ahilyanagar.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {EDUCATION_CATEGORIES.map((category) => (
          <EducationCategoryCard
            key={category.slug}
            category={category}
            isSelected={selectedSlug === category.slug}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {selectedCategory && categoryData && (
        <div
          id="category-listings-panel"
          className="mt-8 bg-[#FFF7F7] border border-[#FEE2E2] rounded-2xl p-5 sm:p-6 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#FEE2E2] pb-4">
            <div>
              <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#B91C1C] mb-1">
                {categoryData.items.length} Listings
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1F2937]">
                {selectedCategory.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
                {selectedCategory.description}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={panelSearch}
                  onChange={(e) => setPanelSearch(e.target.value)}
                  placeholder={`Search ${selectedCategory.name}...`}
                  aria-label={`Search within ${selectedCategory.name}`}
                  className="w-full rounded-xl border border-[#E5E7EB] bg-white pl-9 pr-3 py-2 text-xs sm:text-sm text-[#1F2937] focus:outline-none focus:border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedSlug(null);
                  setPanelSearch("");
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:text-[#DC2626] text-xs sm:text-sm font-semibold text-[#1F2937] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
                Close
              </button>
            </div>
          </div>

          {categoryData.groups ? (
            <div className="space-y-8">
              {categoryData.groups.map((group) => {
                const filtered = group.items.filter(matchesQuery);
                if (filtered.length === 0) return null;
                return (
                  <div key={group.title} className="space-y-3">
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-[#1F2937] border-l-4 border-[#DC2626] pl-3">
                        {group.title}
                      </h4>
                      {group.intro && (
                        <p className="text-xs sm:text-sm text-[#6B7280] mt-1 pl-4">
                          {group.intro}
                        </p>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filtered.map((item) => (
                        <CategoryListingCard
                          key={item.id}
                          item={item}
                          icon={SelectedIcon}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
              {categoryData.groups.every((g) => g.items.filter(matchesQuery).length === 0) && (
                <p className="text-sm text-[#6B7280] py-6 text-center">
                  No matching listings found in {selectedCategory.name}.
                </p>
              )}
            </div>
          ) : (
            (() => {
              const filtered = categoryData.items.filter(matchesQuery);
              return filtered.length === 0 ? (
                <p className="text-sm text-[#6B7280] py-6 text-center">
                  No matching listings found in {selectedCategory.name}.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filtered.map((item) => (
                    <CategoryListingCard
                      key={item.id}
                      item={item}
                      icon={SelectedIcon}
                    />
                  ))}
                </div>
              );
            })()
          )}
        </div>
      )}
    </section>
  );
}
