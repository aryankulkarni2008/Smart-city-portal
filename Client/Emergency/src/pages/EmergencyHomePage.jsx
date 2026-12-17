import React from "react";
import HeroBanner from "../components/HeroBanner";
import HelplineSection from "../components/HelplineSection";
import CategoryPosters from "../components/CategoryPosters";
import CivicEmergencyMap from "../components/CivicEmergencyMap";
import NearMeSection from "../components/NearMeSection";
import WeatherDashboard from "../components/WeatherDashboard";
import { UNVERIFIED_NOTICE } from "../data/emergencyDirectory";

export default function EmergencyHomePage() {
  return (
    <main>
      <HeroBanner />
      <HelplineSection />
      <CategoryPosters />
      <CivicEmergencyMap />
      <NearMeSection />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <p className="text-xs text-[#6B7280] bg-[#FFF7F7] border border-[#E5E7EB] rounded-xl px-4 py-2.5">
          {UNVERIFIED_NOTICE}
        </p>
      </div>
      <WeatherDashboard />
    </main>
  );
}