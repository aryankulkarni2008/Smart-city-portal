import React, { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Compass } from "lucide-react";
import { DESTINATIONS } from "./data/tourismData";
import TourismHomePage from "./pages/TourismHomePage";
import DestinationsListingPage from "./pages/DestinationsListingPage";
import DestinationDetailsPage from "./pages/DestinationDetailsPage";

const SESSION_REVIEWS_KEY = "ahilyanagar_tourism_session_reviews_v1";

export default function TourismModuleApp() {
  const { pathname } = useLocation();
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = window.sessionStorage.getItem(SESSION_REVIEWS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  function handleAddReview(newReview) {
    setReviews((prev) => {
      const next = [newReview, ...prev];
      try {
        window.sessionStorage.setItem(SESSION_REVIEWS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F2937]">
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3">
          <Link to="/tourism" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#DC2626] text-white">
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-[#1F2937] leading-none">
                Ahilyanagar Tourism
              </p>
              <p className="text-[11px] font-medium text-[#6B7280]">
                Smart City Tourism Module
              </p>
            </div>
          </Link>

          <nav aria-label="Tourism Navigation" className="flex flex-wrap items-center gap-1 sm:gap-2">
            <NavLink
              to="/tourism"
              end
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#DC2626] text-white"
                    : "text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/tourism/destinations"
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#DC2626] text-white"
                    : "text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                }`
              }
            >
              Destinations
            </NavLink>
            <a
              href="/tourism#map"
              className="rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
            >
              Map
            </a>
            <a
              href="/tourism#itinerary"
              className="rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
            >
              Itinerary
            </a>
            <a
              href="/tourism#reviews"
              className="rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
            >
              Reviews
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Routes>
          <Route
            index
            element={
              <TourismHomePage
                destinations={DESTINATIONS}
                reviews={reviews}
                onAddReview={handleAddReview}
              />
            }
          />
          <Route
            path="destinations"
            element={<DestinationsListingPage destinations={DESTINATIONS} />}
          />
          <Route
            path="category/:categorySlug"
            element={<DestinationsListingPage destinations={DESTINATIONS} />}
          />
          <Route
            path="destinations/:slug"
            element={<DestinationDetailsPage destinations={DESTINATIONS} />}
          />
          <Route
            path="*"
            element={
              <TourismHomePage
                destinations={DESTINATIONS}
                reviews={reviews}
                onAddReview={handleAddReview}
              />
            }
          />
        </Routes>
      </main>

      <footer className="border-t border-[#E5E7EB] bg-[#FFF7F7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[#1F2937]">
              Ahilyanagar Tourism Module • Integrated Smart City Management System
            </p>
            <p className="text-xs text-[#6B7280] mt-1">
              Client-side tourism directory for Ahilyanagar district, Maharashtra. Always check local
              timings, weather and safety rules before travel.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#B91C1C]">
            <Link to="/tourism" className="hover:underline">
              Overview
            </Link>
            <Link to="/tourism/destinations" className="hover:underline">
              All Destinations
            </Link>
            <a href="/tourism#itinerary" className="hover:underline">
              Itinerary Planner
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}