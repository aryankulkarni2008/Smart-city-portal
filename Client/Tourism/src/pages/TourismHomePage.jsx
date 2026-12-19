import React, { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Compass, ArrowRight, Camera, MapPin } from "lucide-react";
import {
  TOURISM_CATEGORIES,
  computeTourismStats,
} from "../data/tourismData";
import { HERO_IMAGE, HERO_FALLBACK_IMAGE } from "../data/tourismImages";
import DestinationCard from "../components/DestinationCard";
import TouristMap from "../components/TouristMap";
import ItineraryPlanner from "../components/ItineraryPlanner";
import ReviewsSection from "../components/ReviewsSection";

export default function TourismHomePage({ destinations, reviews, onAddReview }) {
  const navigate = useNavigate();
  const categoriesRef = useRef(null);

  const [heroQuery, setHeroQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [mapCategory, setMapCategory] = useState("All");
  const [selectedMapDestination, setSelectedMapDestination] = useState(null);
  const [mapResetNonce, setMapResetNonce] = useState(0);

  const stats = useMemo(() => computeTourismStats(destinations), [destinations]);

  const featuredFour = useMemo(() => {
    const slugs = [
      "shri-vishal-ganpati-mandir",
      "salabat-khans-tomb-chand-bibi-mahal",
      "ahilyanagar-fort-bhuikot-fort",
      "shri-datta-devasthan-trust-vedantnagar",
    ];
    return slugs.map((s) => destinations.find((d) => d.slug === s)).filter(Boolean);
  }, [destinations]);

  const suggestions = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return destinations
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.location.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [destinations, heroQuery]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    setShowSuggestions(false);
    const trimmed = heroQuery.trim();
    navigate(
      trimmed
        ? `/tourism/destinations?search=${encodeURIComponent(trimmed)}`
        : "/tourism/destinations"
    );
  }

  function handleScrollToCategories() {
    categoriesRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  function handleResetMap() {
    setMapCategory("All");
    setSelectedMapDestination(null);
    setMapResetNonce((n) => n + 1);
  }

  const statItems = [
    { label: "Total Historical Places", value: stats.historicalPlaces },
    { label: "Total Temples", value: stats.temples },
    { label: "Total Gardens", value: stats.gardens },
    { label: "Total Trekking Places", value: stats.trekkingPlaces },
    { label: "Total Photography Locations", value: stats.photographyLocations },
    { label: "Total Waterparks and Resorts", value: stats.waterparksAndResorts },
    { label: "Total Lakes and Dams", value: stats.lakesAndDams },
  ];

  return (
    <div className="bg-white text-[#1F2937]">
      <section className="relative overflow-hidden border-b border-[#E5E7EB]">
        <img
          src={HERO_IMAGE}
          alt="Shri Vishal Ganpati Mandir and Ahilyanagar tourism heritage"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = HERO_FALLBACK_IMAGE;
          }}
          className="h-[480px] sm:h-[540px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1F2937]/70" />

        <div className="absolute inset-0 mx-auto flex max-w-6xl flex-col justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#DC2626] px-3 py-1 text-xs font-semibold text-white">
              Integrated Smart City Management System • Tourism
            </span>
            <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Explore the Beauty of Ahilyanagar
            </h1>
            <p className="mt-3 text-sm sm:text-lg text-white/90 leading-relaxed">
              Discover historical landmarks, spiritual destinations, beautiful gardens, adventurous
              trekking locations and unforgettable experiences across Ahilyanagar.
            </p>

            <form onSubmit={handleSearchSubmit} className="relative mt-6">
              <div className="flex flex-col sm:flex-row gap-2 rounded-xl bg-white p-2 shadow-lg">
                <div className="relative flex-1">
                  <Search className="h-4 w-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={heroQuery}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                    onChange={(e) => {
                      setHeroQuery(e.target.value);
                      setShowSuggestions(true);
                    }}
                    placeholder="Search by destination name, category or location..."
                    aria-label="Search destinations by name, category or location"
                    className="w-full rounded-lg pl-9 pr-3 py-2.5 text-sm text-[#1F2937] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B91C1C]"
                >
                  <Search className="h-4 w-4" />
                  <span>Search</span>
                </button>
                <button
                  type="button"
                  onClick={handleScrollToCategories}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#FEF2F2] px-4 py-2.5 text-sm font-semibold text-[#B91C1C] transition hover:bg-[#FEE2E2]"
                >
                  <Compass className="h-4 w-4" />
                  <span>Explore Destinations</span>
                </button>
              </div>

              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-20 mt-1.5 rounded-xl border border-[#E5E7EB] bg-white shadow-xl overflow-hidden">
                  {suggestions.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      onMouseDown={() => navigate(`/tourism/destinations/${item.slug}`)}
                      className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm hover:bg-[#FEF2F2] border-b last:border-b-0 border-[#E5E7EB]"
                    >
                      <div>
                        <p className="font-semibold text-[#1F2937]">{item.name}</p>
                        <p className="text-xs text-[#6B7280]">{item.location}</p>
                      </div>
                      <span className="rounded-full bg-[#FFF7F7] px-2.5 py-0.5 text-xs font-medium text-[#B91C1C]">
                        {item.category}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-14">
        <section aria-label="Tourism Statistics">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {statItems.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] p-3.5 text-center shadow-2xs"
              >
                <p className="text-2xl font-extrabold text-[#DC2626]">{s.value}</p>
                <p className="mt-1 text-xs font-medium text-[#1F2937] leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section ref={categoriesRef} id="categories" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937]">
                Tourism Categories
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Select any category to view all listed destinations across Ahilyanagar district.
              </p>
            </div>
            <Link
              to="/tourism/destinations"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#DC2626] hover:text-[#B91C1C]"
            >
              <span>Browse All Destinations</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {TOURISM_CATEGORIES.map((cat) => {
              const count = destinations.filter((d) => d.category === cat.name).length;
              return (
                <div
                  key={cat.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden bg-[#FEF2F2]">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = cat.fallbackImage;
                        }}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-[#1F2937]/45" />
                      <span className="absolute bottom-3 left-3 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-[#B91C1C]">
                        {count} {count === 1 ? "Destination" : "Destinations"}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="text-base font-bold text-[#1F2937]">{cat.name}</h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                        {cat.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4">
                    <Link
                      to={`/tourism/category/${cat.id}`}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#DC2626] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#B91C1C]"
                    >
                      <span>View Destinations</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937]">
              Featured Destinations
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Highlighted landmarks in Ahilyanagar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredFour.map((item) => (
              <DestinationCard key={item.slug} destination={item} compact />
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#E5E7EB] bg-[#FFF7F7] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Camera className="h-6 w-6 text-[#DC2626] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-bold text-[#1F2937]">
                Photography Locations & Local Studios
              </h3>
              <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
                The Photography Locations category separates scenic tourist spots from local
                photography service providers so you can plan shoots or hire services clearly.
              </p>
            </div>
          </div>
          <Link
            to="/tourism/category/photography-locations"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#B91C1C]"
          >
            <MapPin className="h-4 w-4" />
            <span>Open Photography</span>
          </Link>
        </section>

        <section id="map">
          <TouristMap
            destinations={destinations}
            selectedCategory={mapCategory}
            onSelectCategory={setMapCategory}
            selectedDestination={selectedMapDestination}
            onSelectDestination={setSelectedMapDestination}
            resetNonce={mapResetNonce}
            onResetMap={handleResetMap}
          />
        </section>

        <section id="itinerary">
          <ItineraryPlanner destinations={destinations} />
        </section>

        <section id="reviews">
          <ReviewsSection
            destinations={destinations}
            reviews={reviews}
            onAddReview={onAddReview}
          />
        </section>
      </div>
    </div>
  );
}