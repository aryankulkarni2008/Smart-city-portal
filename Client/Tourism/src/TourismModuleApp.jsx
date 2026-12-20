import React, { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Compass } from "lucide-react";
import { DESTINATIONS } from "./data/tourismData";
import { DonationProvider } from "./context/DonationContext";
import TourismHomePage from "./pages/TourismHomePage";
import DestinationsListingPage from "./pages/DestinationsListingPage";
import DestinationDetailsPage from "./pages/DestinationDetailsPage";
import TempleDonationFormPage from "./pages/TempleDonationFormPage";
import DemoPaymentPage from "./pages/DemoPaymentPage";
import DemoConfirmationPage from "./pages/DemoConfirmationPage";
import DonationSuccessPage from "./pages/DonationSuccessPage";
import DonationReceiptPage from "./pages/DonationReceiptPage";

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
    <div className="tourism-module-root min-h-screen flex flex-col bg-white text-[#1F2937]">
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm shadow-2xs">
        <div className="tourism-navbar-inner mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link to="/tourism" className="tourism-brand-link">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC2626] text-white shadow-xs">
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm sm:text-base font-extrabold text-[#1F2937] leading-tight">
                Ahilyanagar Tourism
              </p>
              <p className="text-xs font-medium text-[#6B7280] leading-tight mt-0.5">
                Smart City Tourism Module
              </p>
            </div>
          </Link>

          <nav aria-label="Tourism Navigation" className="tourism-nav-links">
            <NavLink
              to="/tourism"
              end
              className={({ isActive }) =>
                isActive ? "tourism-nav-link-active" : "tourism-nav-link"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/tourism/destinations"
              className={({ isActive }) =>
                isActive ? "tourism-nav-link-active" : "tourism-nav-link"
              }
            >
              Destinations
            </NavLink>
            <a href="/tourism#map" className="tourism-nav-link">
              Map
            </a>
            <a href="/tourism#itinerary" className="tourism-nav-link">
              Itinerary
            </a>
            <a href="/tourism#reviews" className="tourism-nav-link">
              Reviews
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <DonationProvider>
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
              path="donate/:slug"
              element={<TempleDonationFormPage destinations={DESTINATIONS} />}
            />
            <Route
              path="donate/:slug/payment"
              element={<DemoPaymentPage destinations={DESTINATIONS} />}
            />
            <Route
              path="donate/:slug/confirm"
              element={<DemoConfirmationPage destinations={DESTINATIONS} />}
            />
            <Route
              path="donate/:slug/success"
              element={<DonationSuccessPage destinations={DESTINATIONS} />}
            />
            <Route
              path="donate/:slug/receipt"
              element={<DonationReceiptPage destinations={DESTINATIONS} />}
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
        </DonationProvider>
      </main>

      <footer className="border-t border-[#E5E7EB] bg-[#FFF7F7]">
        <div className="tourism-footer-inner mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div>
            <p className="text-sm font-bold text-[#1F2937]">
              Ahilyanagar Tourism Module • Integrated Smart City Management System
            </p>
            <p className="text-xs text-[#6B7280] mt-1">
              Client-side tourism directory for Ahilyanagar district, Maharashtra. Always check local
              timings, weather and safety rules before travel.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <Link to="/tourism" className="tourism-btn-text rounded-md px-2.5 py-1 hover:underline">
              Overview
            </Link>
            <Link
              to="/tourism/destinations"
              className="tourism-btn-text rounded-md px-2.5 py-1 hover:underline"
            >
              All Destinations
            </Link>
            <a
              href="/tourism#itinerary"
              className="tourism-btn-text rounded-md px-2.5 py-1 hover:underline"
            >
              Itinerary Planner
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}