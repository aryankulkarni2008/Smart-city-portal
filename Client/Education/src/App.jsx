import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import EducationHomePage from "./pages/EducationHomePage";
import InstitutionListingPage from "./pages/InstitutionListingPage";
import InstitutionDetailsPage from "./pages/InstitutionDetailsPage";
import ExploreCoursesSection from "./components/ExploreCoursesSection";
import EducationAdvertisementSection from "./components/EducationAdvertisementSection";
import StudentReviewSection from "./components/StudentReviewSection";
import EducationFooter from "./components/EducationFooter";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F2937]">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route index element={<EducationHomePage />} />
          <Route path="category/:category" element={<InstitutionListingPage />} />
          <Route path="institution/:id" element={<InstitutionDetailsPage />} />
          <Route path="courses" element={<ExploreCoursesSection />} />
          <Route path="advertisements" element={<EducationAdvertisementSection />} />
          <Route path="reviews" element={<StudentReviewSection />} />
          <Route path="*" element={<Navigate to="/education" replace />} />
        </Routes>
      </div>
      <EducationFooter />
    </div>
  );
}