import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import EmergencyHomePage from "./pages/EmergencyHomePage";
import AmbulanceServicesPage from "./pages/AmbulanceServicesPage";
import BloodBankServicesPage from "./pages/BloodBankServicesPage";
import PoliceStationsPage from "./pages/PoliceStationsPage";
import MedicalServicesPage from "./pages/MedicalServicesPage";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#1F2937]">
      <Navbar />
      <Routes>
        <Route index element={<EmergencyHomePage />} />
        <Route path="ambulances" element={<AmbulanceServicesPage />} />
        <Route path="blood-banks" element={<BloodBankServicesPage />} />
        <Route path="police-stations" element={<PoliceStationsPage />} />
        <Route path="medical-services" element={<MedicalServicesPage />} />
        <Route path="*" element={<EmergencyHomePage />} />
      </Routes>
    </div>
  );
}