import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import EmergencyHomePage from "./pages/EmergencyHomePage";
import AmbulanceServicesPage from "./pages/AmbulanceServicesPage";
import BloodBankServicesPage from "./pages/BloodBankServicesPage";
import BloodRequestFormPage from "./pages/BloodRequestFormPage";
import BloodRequestPaymentPage from "./pages/BloodRequestPaymentPage";
import BloodRequestSuccessPage from "./pages/BloodRequestSuccessPage";
import BloodRequestSummaryPage from "./pages/BloodRequestSummaryPage";
import PoliceStationsPage from "./pages/PoliceStationsPage";
import MedicalServicesPage from "./pages/MedicalServicesPage";
import EmergencyFooter from "./components/EmergencyFooter";

export default function App() {
  return (
    <div className="emergency-module-root min-h-screen flex flex-col bg-white text-[#1F2937]">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route index element={<EmergencyHomePage />} />
          <Route path="ambulances" element={<AmbulanceServicesPage />} />
          <Route path="blood-banks" element={<BloodBankServicesPage />} />
          <Route path="blood-banks/apply" element={<BloodRequestFormPage />} />
          <Route path="blood-banks/apply/:bloodBankId" element={<BloodRequestFormPage />} />
          <Route path="blood-banks/summary/:requestId" element={<BloodRequestSummaryPage />} />
          <Route path="blood-banks/payment/:requestId" element={<BloodRequestPaymentPage />} />
          <Route path="blood-banks/success/:requestId" element={<BloodRequestSuccessPage />} />
          <Route path="emergency/blood-banks" element={<BloodBankServicesPage />} />
          <Route path="emergency/blood-banks/apply" element={<BloodRequestFormPage />} />
          <Route path="emergency/blood-banks/apply/:bloodBankId" element={<BloodRequestFormPage />} />
          <Route path="emergency/blood-banks/summary/:requestId" element={<BloodRequestSummaryPage />} />
          <Route path="emergency/blood-banks/payment/:requestId" element={<BloodRequestPaymentPage />} />
          <Route path="emergency/blood-banks/success/:requestId" element={<BloodRequestSuccessPage />} />
          <Route path="police-stations" element={<PoliceStationsPage />} />
          <Route path="emergency/police-stations" element={<PoliceStationsPage />} />
          <Route path="medical-services" element={<MedicalServicesPage />} />
          <Route path="*" element={<EmergencyHomePage />} />
        </Routes>
      </div>
      <EmergencyFooter />
    </div>
  );
}