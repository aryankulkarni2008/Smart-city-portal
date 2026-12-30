import React, { useState, useMemo, useRef, useEffect } from "react";
import { useNavigate, useSearchParams, useLocation, useParams } from "react-router-dom";
import { Plus, X } from "lucide-react";
import { PROPERTY_CATEGORIES } from "../data/ahilyanagarPropertyData";
import { usePropertyData } from "../context/PropertyContext";
import { getPropertyCategoryPath } from "../utils/propertyRoutes";
import CategoryListingPage from "./CategoryListingPage";
import PropertySearchPanel from "../components/property/PropertySearchPanel";
import PropertyStatsRow from "../components/property/PropertyStatsRow";
import CategoryDirectoryGrid from "../components/property/CategoryDirectoryGrid";
import CuratedAdPosters from "../components/property/CuratedAdPosters";
import AhilyanagarGISMap from "../components/property/AhilyanagarGISMap";
import BuildersSection from "../components/property/BuildersSection";
import PropertyFooter from "../components/property/PropertyFooter";
import PropertyHeader from "../components/property/PropertyHeader";
import SavedPropertiesModal from "../components/property/SavedPropertiesModal";
import PropertyCard from "../components/property/PropertyCard";
import PropertyDetailsModal from "../components/property/PropertyDetailsModal";
import AddPropertyModal from "../components/property/AddPropertyModal";

const DEFAULT_FILTERS = {
  listingType: "",
  propertyType: "",
  locality: "",
  minBudget: 0,
  maxBudget: Infinity,
  bhk: "",
  plotSizeRange: "Any Plot Size",
  landType: "All Land Types",
};

export default function HousingPropertyPage() {
  const { categoryId } = useParams();
  if (categoryId) {
    return <CategoryListingPage />;
  }
  return <HousingPropertyDashboard />;
}

function HousingPropertyDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchResultsRef = useRef(null);

  useEffect(() => {
    if (location.state?.scrollToCategories) {
      const timer = window.setTimeout(() => {
        document.getElementById("categories-section")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [location.state]);

  const {
    properties,
    agents,
    builders,
    savedIds,
    countsByCategory,
    addProperty,
    toggleSave,
    selectedItem,
    setSelectedItem,
    addModalCategory,
    setAddModalCategory,
    savedModalOpen,
    setSavedModalOpen,
  } = usePropertyData();

  const locParam = searchParams.get("locality") || "";
  const [draftFilters, setDraftFilters] = useState(() =>
    locParam ? { ...DEFAULT_FILTERS, locality: locParam } : DEFAULT_FILTERS
  );
  const [appliedFilters, setAppliedFilters] = useState(() =>
    locParam ? { ...DEFAULT_FILTERS, locality: locParam } : DEFAULT_FILTERS
  );

  const savedProperties = useMemo(
    () => properties.filter((p) => savedIds.includes(p.id)),
    [properties, savedIds]
  );

  const hasActiveSearch = useMemo(() => {
    return Boolean(
      appliedFilters.listingType ||
        appliedFilters.propertyType ||
        appliedFilters.locality ||
        appliedFilters.minBudget > 0 ||
        appliedFilters.maxBudget < Infinity ||
        appliedFilters.bhk ||
        appliedFilters.plotSizeRange !== "Any Plot Size" ||
        appliedFilters.landType !== "All Land Types"
    );
  }, [appliedFilters]);

  const searchResults = useMemo(() => {
    if (!hasActiveSearch) return [];
    return properties.filter((item) => {
      if (appliedFilters.listingType) {
        const mapped = appliedFilters.listingType === "Buy / Sale" ? "Buy" : appliedFilters.listingType;
        if (item.listingType !== mapped) return false;
      }

      if (appliedFilters.propertyType) {
        const pt = appliedFilters.propertyType.toLowerCase();
        const itemPt = (item.propertyType || "").toLowerCase();
        const itemCfg = (item.configuration || "").toLowerCase();
        if (!itemPt.includes(pt) && !itemCfg.includes(pt)) return false;
      }

      if (appliedFilters.locality && item.locality !== appliedFilters.locality) {
        return false;
      }

      if (item.priceAmount !== null && item.priceAmount !== undefined) {
        if (item.priceAmount < appliedFilters.minBudget) return false;
        if (item.priceAmount > appliedFilters.maxBudget) return false;
      }

      if (appliedFilters.bhk) {
        const target = appliedFilters.bhk.replace("+", "");
        const haystack = `${item.bhk || ""} ${item.configuration || ""}`.toLowerCase();
        if (!haystack.includes(target.toLowerCase())) return false;
      }

      if (appliedFilters.landType && appliedFilters.landType !== "All Land Types") {
        if (item.landType !== appliedFilters.landType) return false;
      }

      if (appliedFilters.plotSizeRange && appliedFilters.plotSizeRange !== "Any Plot Size") {
        const sqFt = item.plotSqFt;
        if (!sqFt) return false;
        if (appliedFilters.plotSizeRange === "Under 2,000 sq. ft." && sqFt >= 2000) return false;
        if (
          appliedFilters.plotSizeRange === "2,000 – 5,000 sq. ft." &&
          (sqFt < 2000 || sqFt > 5000)
        ) {
          return false;
        }
        if (appliedFilters.plotSizeRange === "5,000+ sq. ft." && sqFt <= 5000) return false;
      }

      return true;
    });
  }, [properties, appliedFilters, hasActiveSearch]);

  const handleSearch = () => {
    setAppliedFilters(draftFilters);
    setTimeout(() => {
      searchResultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const handleClear = () => {
    setDraftFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    if (searchParams.get("locality")) {
      setSearchParams({});
    }
  };

  const handleLocalityFromFooter = (locName) => {
    const next = { ...DEFAULT_FILTERS, locality: locName };
    setDraftFilters(next);
    setAppliedFilters(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="properties-module-root min-h-screen bg-surface-white text-text-heading flex flex-col justify-between">
      <div>
        <PropertyHeader
          savedCount={savedIds.length}
          onOpenSaved={() => setSavedModalOpen(true)}
          onPostPropertyClick={() => setAddModalCategory("choose")}
        />

        {/* Hero Band */}
        <div className="bg-gradient-to-b from-surface-veryLight via-surface-soft/70 to-surface-white border-b border-surface-pale">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
            <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-3xl">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-primary bg-surface-white border border-surface-pale px-3 py-1 rounded-full mb-2.5">
                  Ahilyanagar Smart City Portal · Housing &amp; Property
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-text-heading tracking-tight">
                  Find Your Perfect Property in <span className="text-brand-primary">Ahilyanagar</span>
                </h1>
                <p className="text-sm sm:text-base text-text-muted mt-2">
                  Discover flats, houses, residential properties, apartments, plots and commercial spaces according to your requirements.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAddModalCategory("choose")}
                className="prop-btn-primary inline-flex items-center gap-2 rounded-xl bg-brand-primary hover:bg-brand-dark text-surface-white text-xs sm:text-sm font-bold px-5 py-3 shadow-md transition shrink-0"
              >
                <Plus className="w-4 h-4" />
                Post Your Property FREE
              </button>
            </header>

            {/* Search & Filter Panel */}
            <PropertySearchPanel
              filters={draftFilters}
              onChangeFilters={setDraftFilters}
              onSearch={handleSearch}
              onClear={handleClear}
            />

            {/* Statistics Row */}
            <PropertyStatsRow properties={properties} agents={agents} />
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          {/* Active Search Results (Only shown when user actively searches!) */}
          {hasActiveSearch && (
            <section
              ref={searchResultsRef}
              className="mb-12 rounded-2xl border border-[#FEE2E2] bg-[#FFF7F7] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FEE2E2] pb-3 mb-5">
                <div>
                  <h2 className="text-xl font-bold text-[#1F2937]">
                    Matching Property Results ({searchResults.length})
                  </h2>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    Filtered across Ahilyanagar listings based on your selected criteria.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white hover:bg-[#FEE2E2] text-[#DC2626] border border-[#FEE2E2] text-xs font-semibold px-3.5 py-2 transition"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear Search
                </button>
              </div>

              {searchResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {searchResults.map((prop) => (
                    <PropertyCard
                      key={prop.id}
                      property={prop}
                      isSaved={savedIds.includes(prop.id)}
                      onToggleSave={toggleSave}
                      onViewDetails={setSelectedItem}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl bg-white border border-[#E5E7EB] p-8 text-center">
                  <p className="text-sm font-bold text-[#1F2937]">
                    No properties match the selected filter criteria.
                  </p>
                  <p className="text-xs text-[#6B7280] mt-1">
                    Try adjusting your budget range, listing type, configuration, or locality.
                  </p>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="mt-4 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold px-4 py-2"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </section>
          )}

          {/* 10-Category Directory (Navigates to Dedicated Category Pages) */}
          <div id="categories-section" className="scroll-mt-20">
            <CategoryDirectoryGrid
              categories={PROPERTY_CATEGORIES}
              countsByCategory={countsByCategory}
              activeCategory={null}
              onSelectCategory={(id) => navigate(getPropertyCategoryPath(id, location.pathname))}
            />
          </div>

          {/* 4 Curated & MahaRERA Verified Property Posters */}
          <div id="featured-posters" className="scroll-mt-20">
            <CuratedAdPosters properties={properties} onViewDetails={setSelectedItem} />
          </div>

          {/* Ahilyanagar Interactive GIS Ward Map */}
          <div id="gis-map" className="scroll-mt-20">
            <AhilyanagarGISMap properties={properties} onViewDetails={setSelectedItem} />
          </div>

          {/* Builders & Construction Services Advertisements */}
          <div id="builders-section" className="scroll-mt-20">
            <BuildersSection builders={builders} />
          </div>
        </main>
      </div>

      {/* Complete Footer */}
      <PropertyFooter
        onPostPropertyClick={() => setAddModalCategory("choose")}
        onSelectLocality={handleLocalityFromFooter}
      />

      <PropertyDetailsModal item={selectedItem} onClose={() => setSelectedItem(null)} />

      <SavedPropertiesModal
        isOpen={savedModalOpen}
        savedProperties={savedProperties}
        onClose={() => setSavedModalOpen(false)}
        onRemove={toggleSave}
        onViewDetails={setSelectedItem}
      />

      {addModalCategory && (
        <AddPropertyModal
          categoryId={addModalCategory}
          onClose={(savedCatId) => {
            setAddModalCategory(null);
            if (savedCatId) {
              navigate(getPropertyCategoryPath(savedCatId, location.pathname));
            }
          }}
          onAddProperty={addProperty}
        />
      )}
    </div>
  );
}
