import { CATEGORY_META } from '../../data/healthcare';
import CategoryCard from './CategoryCard';

/**
 * 8-category Comprehensive Healthcare Services grid.
 */
export default function CategoryGrid({
  categoriesState,
  highlightedCategories,
  onOpenCategory,
  onOpenAddService,
}) {
  return (
    <section
      id="services"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
          Comprehensive Healthcare Services
        </h2>
        <div className="mt-2 h-1 w-16 rounded-full bg-[#DC2626]" />
        <p className="mt-3 text-sm text-[#6B7280] max-w-2xl">
          Browse verified hospitals, clinics, diagnostic labs, vaccination units, and organ donation centers across Ahilyanagar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORY_META.map((cat) => (
          <CategoryCard
            key={cat.key}
            category={cat}
            count={(categoriesState[cat.key] || []).length}
            isHighlighted={highlightedCategories.includes(cat.key)}
            onOpenCategory={onOpenCategory}
            onOpenAddService={onOpenAddService}
          />
        ))}
      </div>
    </section>
  );
}
