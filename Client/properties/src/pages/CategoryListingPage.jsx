import React, { useState, useMemo, useEffect } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ChevronRight,
  Plus,
  Search,
  RotateCcw,
  Home,
  CheckCircle2,
  X,
  Building2,
} from "lucide-react";
import {
  AHILYANAGAR_LOCALITIES,
  PROPERTY_CATEGORIES,
} from "../data/ahilyanagarPropertyData";
import { usePropertyData } from "../context/PropertyContext";
import PropertyCard from "../components/property/PropertyCard";
import AgentCard from "../components/property/AgentCard";
import BuilderCard from "../components/property/BuilderCard";
import PropertyDetailsModal from "../components/property/PropertyDetailsModal";
import AddPropertyModal from "../components/property/AddPropertyModal";
import PropertyFooter from "../components/property/PropertyFooter";
import PropertyHeader from "../components/property/PropertyHeader";
import SavedPropertiesModal from "../components/property/SavedPropertiesModal";
import { getPropertyHomePath, getPropertyCategoryPath } from "../utils/propertyRoutes";

export default function CategoryListingPage() {
  const { categoryId } = useParams();
  return <CategoryListingContent key={categoryId} categoryId={categoryId} />;
}

function CategoryListingContent({ categoryId }) {
  const navigate = useNavigate();
  const location = useLocation();
  const homePath = getPropertyHomePath(location.pathname);
  const {
    properties,
    agents,
    builders,
    savedIds,
    toggleSave,
    addProperty,
    selectedItem,
    setSelectedItem,
    addModalCategory,
    setAddModalCategory,
    savedModalOpen,
    setSavedModalOpen,
    recentAddedNotice,
    clearRecentAddedNotice,
  } = usePropertyData();

  const [query, setQuery] = useState("");
  const [locality, setLocality] = useState("");
  const [listingType, setListingType] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [categoryId]);

  useEffect(() => {
    if (!recentAddedNotice) return;
    const timer = window.setTimeout(() => {
      clearRecentAddedNotice();
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [recentAddedNotice, clearRecentAddedNotice]);

  const savedProperties = useMemo(
    () => properties.filter((p) => savedIds.includes(p.id)),
    [properties, savedIds]
  );

  const categoryMeta = PROPERTY_CATEGORIES.find((c) => c.id === categoryId);

  const isAgents = categoryId === "maharera-agents";
  const isBuilders = categoryId === "builders-construction";

  const categoryProperties = useMemo(() => {
    if (isAgents || isBuilders) return [];
    return properties.filter((p) => p.categoryId === categoryId);
  }, [properties, categoryId, isAgents, isBuilders]);

  const filteredProperties = useMemo(() => {
    return categoryProperties.filter((item) => {
      if (locality && item.locality !== locality) return false;
      if (listingType && item.listingType !== listingType) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${item.name} ${item.locality} ${item.address} ${item.configuration || ""} ${item.ownerName || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [categoryProperties, locality, listingType, query]);

  const filteredAgents = useMemo(() => {
    if (!isAgents) return [];
    return agents.filter((ag) => {
      if (locality && ag.locality !== locality) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${ag.agencyName} ${ag.agentName} ${ag.mahareraNo} ${ag.specialization} ${ag.locality}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [agents, isAgents, locality, query]);

  const filteredBuilders = useMemo(() => {
    if (!isBuilders) return [];
    return builders.filter((b) => {
      if (locality && b.locality !== locality) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${b.companyName} ${b.serviceType} ${b.founder} ${b.address}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [builders, isBuilders, locality, query]);

  const availableListingTypes = useMemo(() => {
    const types = new Set(categoryProperties.map((p) => p.listingType).filter(Boolean));
    return Array.from(types);
  }, [categoryProperties]);

  const totalInCategory = isAgents
    ? agents.length
    : isBuilders
    ? builders.length
    : categoryProperties.length;

  const totalShown = isAgents
    ? filteredAgents.length
    : isBuilders
    ? filteredBuilders.length
    : filteredProperties.length;

  const hasFilters = Boolean(query.trim() || locality || listingType);

  const countUnitSingular = isAgents ? "Agent" : isBuilders ? "Builder" : "Property";
  const countUnitPlural = isAgents ? "Agents" : isBuilders ? "Builders" : "Properties";
  const countBadgeText = hasFilters
    ? `${totalShown} of ${totalInCategory} ${totalInCategory === 1 ? countUnitSingular : countUnitPlural}`
    : `${totalInCategory} ${totalInCategory === 1 ? countUnitSingular : countUnitPlural}`;

  const resetFilters = () => {
    setQuery("");
    setLocality("");
    setListingType("");
  };

  if (!categoryMeta) {
    return (
      <div className="properties-module-root min-h-screen bg-white text-[#1F2937] flex flex-col justify-between">
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-extrabold text-[#1F2937]">Category Not Found</h1>
          <p className="text-sm text-[#6B7280] mt-2">
            The requested property category does not exist.
          </p>
          <Link
            to={homePath}
            state={{ scrollToCategories: true }}
            className="prop-btn-primary mt-5 inline-flex items-center gap-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold px-5 py-2.5 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Categories
          </Link>
        </div>
        <PropertyFooter onPostPropertyClick={() => setAddModalCategory("choose")} />
      </div>
    );
  }

  return (
    <div className="properties-module-root min-h-screen bg-surface-white text-text-heading flex flex-col justify-between">
      <div>
        <PropertyHeader
          savedCount={savedIds.length}
          onOpenSaved={() => setSavedModalOpen(true)}
          onPostPropertyClick={() =>
            setAddModalCategory(categoryMeta.supportsAddForm ? categoryMeta.id : "choose")
          }
        />
        {/* Top Category Header Banner */}
        <div className="bg-[#FFF7F7] border-b border-[#FEE2E2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280] mb-4">
              <Link to={homePath} className="prop-link-muted inline-flex items-center gap-1 hover:text-[#DC2626] font-medium">
                <Home className="w-3.5 h-3.5" />
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to={homePath} className="prop-link-muted hover:text-[#DC2626] font-medium">
                Housing &amp; Property
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-bold text-[#DC2626]">{categoryMeta.title}</span>
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="max-w-2xl min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                  <Link
                    to={homePath}
                    state={{ scrollToCategories: true }}
                    className="prop-link-outline inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#E5E7EB] hover:border-[#DC2626] text-xs font-semibold text-[#1F2937] px-3 py-1.5 transition"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-[#DC2626]" />
                    Back to Categories
                  </Link>
                  <span className="inline-flex items-center rounded-full bg-[#FEF2F2] border border-[#FEE2E2] text-[#DC2626] text-xs font-bold px-3 py-1">
                    {countBadgeText}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] tracking-tight break-words">
                  {categoryMeta.title}
                </h1>
                <p className="text-sm text-[#6B7280] mt-1.5">{categoryMeta.description}</p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setAddModalCategory(categoryMeta.supportsAddForm ? categoryMeta.id : "choose")
                }
                className="prop-btn-primary inline-flex items-center justify-center gap-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-[#FFFFFF] text-xs sm:text-sm font-bold px-5 py-3 shadow-md transition-colors duration-200 shrink-0 self-start sm:self-center"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Property</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category-Specific Filter Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {recentAddedNotice && recentAddedNotice.categoryId === categoryId && (
            <div
              role="status"
              className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-800 shadow-sm"
            >
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span className="break-words">
                  Property &ldquo;{recentAddedNotice.propertyName}&rdquo; has been added to{" "}
                  {categoryMeta.title}.
                </span>
              </div>
              <button
                type="button"
                onClick={clearRecentAddedNotice}
                aria-label="Dismiss notification"
                className="rounded-lg p-1 text-emerald-700 hover:bg-emerald-100 shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 shadow-sm mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] mb-1">
                Search within {categoryMeta.title}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name, landmark, address, or configuration..."
                  className="w-full rounded-lg border border-[#E5E7EB] pl-9 pr-3 py-2 text-xs sm:text-sm text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] mb-1">
                Locality
              </label>
              <select
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:text-sm text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
              >
                <option value="">All Localities</option>
                {AHILYANAGAR_LOCALITIES.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              {availableListingTypes.length > 1 && (
                <div className="flex-1">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] mb-1">
                    Listing Type
                  </label>
                  <select
                    value={listingType}
                    onChange={(e) => setListingType(e.target.value)}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs sm:text-sm text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
                  >
                    <option value="">All Types</option>
                    {availableListingTypes.map((lt) => (
                      <option key={lt} value={lt}>
                        {lt}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] border border-[#FEE2E2] px-3 py-2 text-xs font-semibold transition h-[38px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Category Listings Grid (Strictly Isolated to this Category) */}
          {isAgents ? (
            filteredAgents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredAgents.map((agent) => (
                  <AgentCard key={agent.id} agent={agent} onViewDetails={setSelectedItem} />
                ))}
              </div>
            ) : (
              <EmptyCategoryState
                title="No MahaRERA agents match your filter."
                subtitle="Try clearing your search or locality filter to view all registered agents."
                hasFilters={hasFilters}
                onReset={resetFilters}
                homePath={homePath}
              />
            )
          ) : isBuilders ? (
            filteredBuilders.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBuilders.map((builder) => (
                  <BuilderCard key={builder.id} builder={builder} />
                ))}
              </div>
            ) : (
              <EmptyCategoryState
                title="No builders match your filter."
                subtitle="Try clearing your search or locality filter to view all construction partners."
                hasFilters={hasFilters}
                onReset={resetFilters}
                homePath={homePath}
              />
            )
          ) : filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProperties.map((prop) => (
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
            <EmptyCategoryState
              title={
                hasFilters
                  ? `No ${categoryMeta.title} match your filter.`
                  : `No ${categoryMeta.title} listings added yet.`
              }
              subtitle={
                hasFilters
                  ? "Try clearing your search or locality filter."
                  : "No properties are currently listed in this category. Click Add Property to publish a new listing."
              }
              hasFilters={hasFilters}
              onReset={resetFilters}
              addLabel="Add Property"
              onAdd={() => setAddModalCategory(categoryMeta.id)}
              homePath={homePath}
            />
          )}
        </div>
      </div>

      <PropertyFooter onPostPropertyClick={() => setAddModalCategory("choose")} />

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
            if (savedCatId && savedCatId !== categoryId) {
              navigate(getPropertyCategoryPath(savedCatId, location.pathname));
            }
          }}
          onAddProperty={addProperty}
        />
      )}
    </div>
  );
}

function EmptyCategoryState({ title, subtitle, hasFilters, onReset, addLabel, onAdd, homePath }) {
  return (
    <div className="rounded-2xl border border-[#FEE2E2] bg-[#FFF7F7] p-8 sm:p-10 text-center">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#FEE2E2] bg-white text-[#DC2626] shadow-sm">
        <Building2 className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="text-base font-bold text-[#1F2937]">{title}</p>
      {subtitle && <p className="text-xs sm:text-sm text-[#6B7280] mt-1 max-w-md mx-auto">{subtitle}</p>}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg bg-white border border-[#E5E7EB] hover:bg-gray-50 text-[#1F2937] text-xs font-semibold px-4 py-2.5 transition"
          >
            Reset Filters
          </button>
        )}
        {addLabel && (
          <button
            type="button"
            onClick={onAdd}
            className="prop-btn-primary inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold px-4 py-2.5 transition"
          >
            <Plus className="w-4 h-4" />
            {addLabel}
          </button>
        )}
        {homePath && (
          <Link
            to={homePath}
            state={{ scrollToCategories: true }}
            className="prop-link-outline inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#E5E7EB] hover:border-[#DC2626] text-xs font-semibold text-[#1F2937] px-4 py-2.5 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#DC2626]" />
            Back to Categories
          </Link>
        )}
      </div>
    </div>
  );
}
