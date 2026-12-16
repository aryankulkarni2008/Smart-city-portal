import React from 'react';
import {
  Building2,
  Utensils,
  Coffee,
  Flame,
  Croissant,
  Sparkles,
  Package,
  Sandwich,
  ChefHat,
  PartyPopper,
  HeartHandshake,
  BedDouble,
  Trees,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import CategoryListPanel from './CategoryListPanel';

const ICON_MAP = {
  Building2,
  Utensils,
  Coffee,
  Flame,
  Croissant,
  Sparkles,
  Package,
  Sandwich,
  ChefHat,
  PartyPopper,
  HeartHandshake,
  BedDouble,
  Trees,
};

export default function CategoryGrid({ activeCategoryId, onSelectCategory, onDirections }) {
  const activeCategory = CATEGORIES.find((c) => c.id === activeCategoryId) || null;

  return (
    <section id="categories-section" className="bg-surface-soft px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-2xl font-extrabold tracking-tight text-text-heading sm:text-3xl">
            Browse by Hospitality Category
          </h2>
          <p className="mt-1.5 text-sm text-text-muted sm:text-base">
            Select any category below to inspect verified listings, specialties, contacts, and map directions.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Utensils;
            const isActive = cat.id === activeCategoryId;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(isActive ? null : cat.id)}
                aria-expanded={isActive}
                className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 sm:p-5 ${
                  isActive
                    ? 'border-brand-primary bg-brand-primary text-surface-white shadow-md -translate-y-0.5'
                    : 'border-line bg-surface-white text-text-heading shadow-sm hover:-translate-y-1 hover:border-brand-primary hover:shadow-md'
                }`}
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? 'bg-surface-white/20 text-surface-white'
                        : 'bg-surface-pale text-brand-primary group-hover:bg-brand-primary group-hover:text-surface-white'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      isActive
                        ? 'bg-surface-white text-brand-primary'
                        : 'bg-surface-pale text-brand-dark'
                    }`}
                  >
                    {cat.data.length}
                  </span>
                </div>

                <div className="mt-4">
                  <h3
                    className={`text-base font-bold ${
                      isActive ? 'text-surface-white' : 'text-text-heading'
                    }`}
                  >
                    {cat.title}
                  </h3>
                  <p
                    className={`mt-1 line-clamp-1 text-xs ${
                      isActive ? 'text-surface-white/90' : 'text-text-muted'
                    }`}
                  >
                    {cat.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {activeCategory && (
          <CategoryListPanel
            key={activeCategory.id}
            category={activeCategory}
            onClose={() => onSelectCategory(null)}
            onDirections={onDirections}
          />
        )}
      </div>
    </section>
  );
}
