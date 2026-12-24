import React, { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import {
  Camera,
  Church,
  Compass,
  Landmark,
  MapPinned,
  Phone,
} from "lucide-react";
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

function scrollToTourismItinerary() {
  window.setTimeout(() => {
    document.getElementById("itinerary")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 100);
}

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

      <footer className="mt-10 w-full border-t border-[#E5E7EB]">
        <div className="h-1 bg-[#DC2626]" />
        <div className="bg-[#1F2937] text-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <section>
                <h2 className="text-lg font-bold">Ahilyanagar Smart City</h2>
                <p className="mt-1 text-sm font-semibold italic text-white/80">
                  Tourism &amp; Heritage Module
                </p>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  Explore historic forts, temples, museums, scenic viewpoints, and weekend getaways across Ahilyanagar and nearby destinations.
                </p>
              </section>

              <nav aria-label="Tourism footer links">
                <h3 className="text-sm font-bold uppercase tracking-wide text-white">Quick Links</h3>
                <ul className="mt-4 space-y-3">
                  <li>
                    <Link
                      to="/tourism/category/historical-places"
                      className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white hover:underline"
                    >
                      <Landmark className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
                      Historical Forts &amp; Monuments
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/tourism/category/famous-temples"
                      className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white hover:underline"
                    >
                      <Church className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
                      Temples &amp; Spiritual Sites
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/tourism/category/historical-places"
                      className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white hover:underline"
                    >
                      <Camera className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
                      Museums &amp; Cultural Spots
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/tourism#itinerary"
                      onClick={scrollToTourismItinerary}
                      className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white hover:underline"
                    >
                      <MapPinned className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
                      Day Trips &amp; Travel Guides
                    </Link>
                  </li>
                </ul>
              </nav>

              <section>
                <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                  Tourism Helpdesk
                </h3>
                <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-white/85">
                  <Phone className="h-4 w-4 shrink-0 text-[#FCA5A5]" aria-hidden="true" />
                  <span>
                    Phone:{" "}
                    <a href="tel:+919822099300" className="text-white underline-offset-4 hover:text-[#FCA5A5] hover:underline">
                      +91 98220 99300
                    </a>{" "}
                    | Daily: 8:00 AM – 8:00 PM
                  </span>
                </p>
              </section>
            </div>

            <div className="mt-8 border-t border-white/15 pt-5 text-xs text-white/60">
              © 2026 Ahilyanagar Smart City Portal. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}