import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PropertyProvider } from "./context/PropertyContext";
import HousingPropertyPage from "./pages/HousingPropertyPage";
import CategoryListingPage from "./pages/CategoryListingPage";

export default function App() {
  return (
    <PropertyProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HousingPropertyPage />} />
          <Route path="/housing-property" element={<HousingPropertyPage />} />
          <Route path="/category/:categoryId" element={<CategoryListingPage />} />
          <Route path="/housing-property/category/:categoryId" element={<CategoryListingPage />} />
        </Routes>
      </BrowserRouter>
    </PropertyProvider>
  );
}
