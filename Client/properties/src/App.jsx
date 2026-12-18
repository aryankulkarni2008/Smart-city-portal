import React from "react";
import { Routes, Route } from "react-router-dom";
import { PropertyProvider } from "./context/PropertyContext";
import HousingPropertyPage from "./pages/HousingPropertyPage";
import CategoryListingPage from "./pages/CategoryListingPage";

export default function App() {
  return (
    <PropertyProvider>
      <Routes>
        <Route path="/" element={<HousingPropertyPage />} />
        <Route path="/housing-property" element={<HousingPropertyPage />} />
        <Route path="/properties" element={<HousingPropertyPage />} />
        <Route path="/category/:categoryId" element={<CategoryListingPage />} />
        <Route path="/properties/category/:categoryId" element={<CategoryListingPage />} />
        <Route path="/housing-property/category/:categoryId" element={<CategoryListingPage />} />
      </Routes>
    </PropertyProvider>
  );
}
