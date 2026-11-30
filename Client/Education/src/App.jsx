import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import EducationHomePage from "./pages/EducationHomePage";
import InstitutionListingPage from "./pages/InstitutionListingPage";
import InstitutionDetailsPage from "./pages/InstitutionDetailsPage";
import ExploreCoursesSection from "./components/ExploreCoursesSection";
import EducationAdvertisementSection from "./components/EducationAdvertisementSection";
import StudentReviewSection from "./components/StudentReviewSection";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#1F2937]">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/education" replace />} />
        <Route path="/education" element={<EducationHomePage />} />
        <Route path="/education/category/:category" element={<InstitutionListingPage />} />
        <Route path="/education/institution/:id" element={<InstitutionDetailsPage />} />
        <Route path="/education/courses" element={<ExploreCoursesSection />} />
        <Route path="/education/advertisements" element={<EducationAdvertisementSection />} />
        <Route path="/education/reviews" element={<StudentReviewSection />} />
        <Route path="*" element={<Navigate to="/education" replace />} />
      </Routes>
    </div>
  );
}