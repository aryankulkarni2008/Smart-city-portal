
import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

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

import {
  INITIAL_DEMO_PROVIDERS,
  INITIAL_DEMO_REVIEWS,
} from "./data/homeServicesDemoData";

export default function App() {
  const [providers, setProviders] = useState(INITIAL_DEMO_PROVIDERS);
  const [reviews, setReviews] = useState(INITIAL_DEMO_REVIEWS);
  const [bookings, setBookings] = useState([]);

  const [activeCategorySlug, setActiveCategorySlug] = useState("plumber");
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [requestProvider, setRequestProvider] = useState(null);
  const [bookingProvider, setBookingProvider] = useState(null);

  const [viewMode, setViewMode] = useState("home");

  const openCategory = (slug) => {
    setActiveCategorySlug(slug);
    setViewMode("listing");
  };

  const openDetails = (provider) => {
    setSelectedProvider(provider);
    setViewMode("details");
  };

  return (
    <div className="min-h-screen bg-white text-[#1F2937]">
      <Navbar />

      <Routes>
        {/* Default page: Home Services */}
        <Route
          path="/"
          element={<Navigate to="/home-services" replace />}
        />

        {/* Home Services */}
        <Route
          path="/home-services"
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

        {/* Emergency Module */}
        <Route
          path="/emergency"
          element={<EmergencyHomePage />}
        />

        <Route
          path="/emergency/ambulances"
          element={<AmbulanceServicesPage />}
        />

        <Route
          path="/emergency/blood-banks"
          element={<BloodBankServicesPage />}
        />

        <Route
          path="/emergency/police-stations"
          element={<PoliceStationsPage />}
        />

        <Route
          path="/emergency/medical-services"
          element={<MedicalServicesPage />}
        />

        {/* Unknown URLs */}
        <Route
          path="*"
          element={<Navigate to="/home-services" replace />}
        />
      </Routes>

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
