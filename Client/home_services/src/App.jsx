
import React, { useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";

// Emergency Module
import EmergencyHomePage from "./pages/EmergencyHomePage";
import AmbulanceServicesPage from "./pages/AmbulanceServicesPage";
import BloodBankServicesPage from "./pages/BloodBankServicesPage";
import PoliceStationsPage from "./pages/PoliceStationsPage";
import MedicalServicesPage from "./pages/MedicalServicesPage";

// Home Services Module
import HomeServicesPage from "./pages/HomeServicesPage";
import ServiceListingPage from "./pages/ServiceListingPage";
import ProviderDetailsPage from "./pages/ProviderDetailsPage";

import ServiceRequestForm from "./components/ServiceRequestForm";
import BookingForm from "./components/BookingForm";
import HomeServicesFooter from "./components/HomeServicesFooter";
import EmergencyFooter from "./components/EmergencyFooter";

import {
  INITIAL_DEMO_PROVIDERS,
  INITIAL_DEMO_REVIEWS,
} from "./data/homeServicesDemoData";

export default function App() {
  const location = useLocation();
  const [providers, setProviders] = useState(INITIAL_DEMO_PROVIDERS);
  const [reviews, setReviews] = useState(INITIAL_DEMO_REVIEWS);
  const [bookings, setBookings] = useState([]);

  const [activeCategorySlug, setActiveCategorySlug] = useState("plumber");
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [requestProvider, setRequestProvider] = useState(null);
  const [bookingProvider, setBookingProvider] = useState(null);

  const [viewMode, setViewMode] = useState("home");

  const isEmergencyRoute =
    location.pathname === "/emergency" || location.pathname.startsWith("/emergency/");

  const openCategory = (slug) => {
    setActiveCategorySlug(slug);
    setViewMode("listing");
  };

  const openDetails = (provider) => {
    setSelectedProvider(provider);
    setViewMode("details");
  };

  const navigateFromFooter = (target) => {
    let sectionId;
    if (target === "all-services" || target === "feedback") {
      setViewMode("home");
      sectionId = target === "all-services" ? "home-service-categories" : "home-service-feedback";
    } else {
      setActiveCategorySlug("plumber");
      setViewMode("listing");
      sectionId = "service-providers";
    }

    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ block: "start" });
    }, 0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F2937]">
      <Navbar />

      <div className="flex-1">
      <Routes>
        <Route
          index
          element={
            <>
              {viewMode === "home" && (
                <HomeServicesPage
                  providers={providers}
                  reviews={reviews}
                  bookings={bookings}
                  onSelectCategory={openCategory}
                  onAddReview={(rev) =>
                    setReviews((prev) => [rev, ...prev])
                  }
                />
              )}

              {viewMode === "listing" && (
                <ServiceListingPage
                  categorySlug={activeCategorySlug}
                  providers={providers}
                  onBackHome={() => setViewMode("home")}
                  onSelectProvider={openDetails}
                  onRequestService={(prov) => setRequestProvider(prov)}
                  onBookNow={(prov) => setBookingProvider(prov)}
                  onAddDemoProvider={(newProv) =>
                    setProviders((prev) => [newProv, ...prev])
                  }
                />
              )}

              {viewMode === "details" && (
                <ProviderDetailsPage
                  provider={selectedProvider}
                  reviews={reviews}
                  onBack={() => setViewMode("listing")}
                  onRequestService={(prov) => setRequestProvider(prov)}
                  onBookNow={(prov) => setBookingProvider(prov)}
                />
              )}
            </>
          }
        />

        <Route
          path="emergency"
          element={<EmergencyHomePage />}
        />

        <Route
          path="emergency/ambulances"
          element={<AmbulanceServicesPage />}
        />

        <Route
          path="emergency/blood-banks"
          element={<BloodBankServicesPage />}
        />

        <Route
          path="emergency/police-stations"
          element={<PoliceStationsPage />}
        />

        <Route
          path="emergency/medical-services"
          element={<MedicalServicesPage />}
        />

        <Route
          path="*"
          element={<Navigate to="/home-services" replace />}
        />
      </Routes>
      </div>

      {isEmergencyRoute ? (
        <EmergencyFooter />
      ) : (
        <HomeServicesFooter onNavigate={navigateFromFooter} />
      )}

      {/* Service Request Modal */}
      {requestProvider && (
        <ServiceRequestForm
          provider={requestProvider}
          onClose={() => setRequestProvider(null)}
        />
      )}

      {/* Booking Modal */}
      {bookingProvider && (
        <BookingForm
          provider={bookingProvider}
          providers={providers}
          onClose={() => setBookingProvider(null)}
          onConfirmBooking={(newBooking) =>
            setBookings((prev) => [newBooking, ...prev])
          }
        />
      )}
    </div>
  );
}
