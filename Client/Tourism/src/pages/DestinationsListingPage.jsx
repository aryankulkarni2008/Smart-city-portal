import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Search, RotateCcw, ArrowLeft } from "lucide-react";
import { TOURISM_CATEGORIES } from "../data/tourismData";
import DestinationCard from "../components/DestinationCard";

export default function DestinationsListingPage({ destinations }) {
  const { categorySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategoryFromSlug = useMemo(() => {
    if (!categorySlug) return "All";
    const found = TOURISM_CATEGORIES.find((c) => c.id === categorySlug);
    return found ? found.name : "All";
  }, [categorySlug]);

  const [searchText, setSearchText] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(initialCategoryFromSlug);
  const [sortBy, setSortBy] = useState("default");
  const [photoFilter, setPhotoFilter] = useState("all");

  useEffect(() => {
    setSelectedCategory(initialCategoryFromSlug);
  }, [initialCategoryFromSlug]);

  useEffect(() => {
    const paramSearch = searchParams.get("search");
    if (paramSearch !== null) {
      setSearchText(paramSearch);
    }
  }, [searchParams]);

  const filteredDestinations = useMemo(() => {
    const q = searchText.trim().toLowerCase();

    const list = destinations.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }

      if (selectedCategory === "Photography Locations") {
        if (photoFilter === "places" && item.isPhotographyService) return false;
        if (photoFilter === "services" && !item.isPhotographyService) return false;
      }

      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortBy === "alpha-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "alpha-desc") {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "rating-desc") {
      sorted.sort((a, b) => {
        const ra = typeof a.rating === "number" ? a.rating : -1;
        const rb = typeof b.rating === "number" ? b.rating : -1;
        if (rb !== ra) return rb - ra;
        return a.name.localeCompare(b.name);
      });
    }

    return sorted;
  }, [destinations, selectedCategory, searchText, sortBy, photoFilter]);

  function handleResetAll() {
    setSearchText("");
    setSelectedCategory("All");
    setSortBy("default");
    setPhotoFilter("all");
    setSearchParams({});
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/tourism"
            className="tourism-btn-text inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs sm:text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Tourism Home</span>
          </Link>
          <h1 className="mt-2 text-2xl sm:text-4xl font-bold text-[#1F2937]">
            {selectedCategory === "All" ? "All Ahilyanagar Destinations" : selectedCategory}
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Showing {filteredDestinations.length}{" "}
            {filteredDestinations.length === 1 ? "result" : "results"}.
          </p>
        </div>
      </div>

      {selectedCategory === "Famous Temples" && (
        <div className="rounded-2xl border border-[#FEE2E2] bg-[#FEF2F2] px-4 py-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs sm:text-sm font-medium text-[#1F2937]">
            Explore all 10 renowned temples in Ahilyanagar. Click{" "}
            <strong className="text-[#B91C1C]">View Details</strong> on any temple to read visitor
            information or try the <strong className="text-[#B91C1C]">Demo Temple Donation</strong>{" "}
            feature.
          </p>
          <span className="rounded-full bg-white border border-[#FCA5A5] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#B91C1C]">
            Demo Donation Enabled
          </span>
        </div>
      )}

      <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFF7F7] p-4 sm:p-5 space-y-4">
        <div className="tourism-listing-filters">
          <div className="tourism-listing-search relative">
            <Search className="h-4 w-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search by name, category or location..."
              aria-label="Search destinations"
              className="h-[42px] w-full rounded-lg border border-[#E5E7EB] bg-white pl-9 pr-3 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
            />
          </div>

          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="h-[42px] w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
            >
              <option value="All">All Categories</option>
              {TOURISM_CATEGORIES.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort destinations"
              className="h-[42px] min-w-0 flex-1 rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
            >
              <option value="default">Default Order</option>
              <option value="alpha-asc">Name: A to Z</option>
              <option value="alpha-desc">Name: Z to A</option>
              <option value="rating-desc">Rating: High to Low</option>
            </select>

            <button
              type="button"
              onClick={handleResetAll}
              className="tourism-btn-secondary h-[42px] shrink-0 inline-flex items-center gap-1.5 rounded-lg px-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {selectedCategory === "Photography Locations" && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-[#1F2937]">Show:</span>
            {[
              { id: "all", label: "All Photography Entries" },
              { id: "places", label: "Tourist Photography Locations" },
              { id: "services", label: "Photography Service Providers" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPhotoFilter(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  photoFilter === tab.id ? "tourism-btn-primary" : "tourism-pill-secondary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {filteredDestinations.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-10 text-center space-y-3">
          <h2 className="text-lg font-bold text-[#1F2937]">No matching destinations found</h2>
          <p className="text-sm text-[#6B7280]">
            Try clearing your search term or resetting the category and sorting filters.
          </p>
          <button
            type="button"
            onClick={handleResetAll}
            className="tourism-btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset All Filters</span>
          </button>
        </div>
      ) : (
        <div className="tourism-cards-grid-3">
          {filteredDestinations.map((dest) => (
            <DestinationCard key={dest.slug} destination={dest} />
          ))}
        </div>
      )}
    </div>
  );
}