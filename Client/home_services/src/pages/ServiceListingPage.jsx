import React, { useState, useMemo } from "react";
import { Plus, ChevronRight } from "lucide-react";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import ServiceProviderCard from "../components/ServiceProviderCard";
import ProviderRegistrationForm from "../components/ProviderRegistrationForm";
import { HOME_SERVICE_CATEGORIES } from "../data/homeServicesDemoData";

const INITIAL_FILTERS = {
  minRating: "0",
  maxFee: "",
  availability: "all",
  locality: "all",
  sortBy: "rating-desc",
};

export default function ServiceListingPage({
  categorySlug,
  providers,
  onBackHome,
  onSelectProvider,
  onRequestService,
  onBookNow,
  onAddDemoProvider,
}) {
  const category =
    HOME_SERVICE_CATEGORIES.find((c) => c.slug === categorySlug) || HOME_SERVICE_CATEGORIES[0];
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [regOpen, setRegOpen] = useState(false);

  const categoryProviders = useMemo(
    () => providers.filter((p) => p.categorySlug === category.slug),
    [providers, category.slug]
  );

  const localities = useMemo(
    () => [...new Set(categoryProviders.map((p) => p.locality).filter(Boolean))],
    [categoryProviders]
  );

  const displayed = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = categoryProviders.filter((p) => {
      const matchSearch =
        !q ||
        p.businessName.toLowerCase().includes(q) ||
        p.ownerName.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q);
      const matchRating = Number(p.rating) >= Number(filters.minRating);
      const matchFee = !filters.maxFee || Number(p.startingFee) <= Number(filters.maxFee);
      const matchAvail = filters.availability === "all" || p.availableNow;
      const matchLoc = filters.locality === "all" || p.locality === filters.locality;
      return matchSearch && matchRating && matchFee && matchAvail && matchLoc;
    });

    return [...list].sort((a, b) => {
      if (filters.sortBy === "price-asc") return a.startingFee - b.startingFee;
      if (filters.sortBy === "price-desc") return b.startingFee - a.startingFee;
      if (filters.sortBy === "name-asc") return a.businessName.localeCompare(b.businessName);
      return b.rating - a.rating;
    });
  }, [categoryProviders, search, filters]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white text-[#1F2937]">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#6B7280] mb-4">
        <button type="button" onClick={onBackHome} className="hover:text-[#DC2626] font-medium cursor-pointer">
          Home Services
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#1F2937] font-semibold">{category.name} Services</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">{category.name} Services</h1>
          <p className="text-sm text-[#6B7280] mt-1">{category.description}</p>
          <p className="text-xs font-semibold text-[#B91C1C] mt-2">
            Showing {displayed.length} of {categoryProviders.length} demo providers • Demo listings – Municipal verification status pending.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setRegOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {category.addLabel}
        </button>
      </div>

      <div className="mb-4 max-w-xl">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder={`Search ${category.name.toLowerCase()} providers or localities...`}
        />
      </div>

      <FilterPanel
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
        localities={localities}
      />

      {displayed.length === 0 ? (
        <div className="bg-[#FEF2F2] border border-[#E5E7EB] rounded-2xl p-8 text-center text-sm text-[#6B7280]">
          No providers match your current search or filter criteria.
        </div>
      ) : (
        <div id="service-providers" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayed.map((provider) => (
            <ServiceProviderCard
              key={provider.id}
              provider={provider}
              onViewDetails={onSelectProvider}
              onRequestService={onRequestService}
              onBookNow={onBookNow}
            />
          ))}
        </div>
      )}

      <ProviderRegistrationForm
        isOpen={regOpen}
        onClose={() => setRegOpen(false)}
        categoryName={category.name}
        categorySlug={category.slug}
        onDemoRegister={onAddDemoProvider}
      />
    </main>
  );
}