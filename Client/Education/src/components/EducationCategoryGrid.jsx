import React from "react";
import EducationCategoryCard from "./EducationCategoryCard";
import { EDUCATION_CATEGORIES } from "../data/educationDirectory";

export default function EducationCategoryGrid({ onSelectCategory }) {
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

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {EDUCATION_CATEGORIES.map((category) => (
          <EducationCategoryCard
            key={category.slug}
            category={category}
            onSelect={onSelectCategory}
          />
        ))}
      </div>
    </section>
  );
}