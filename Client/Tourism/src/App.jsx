import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import TourismModuleApp from "./TourismModuleApp";

export default function App() {
  return (
      <Routes>
        <Route path="/" element={<Navigate to="/tourism" replace />} />
        <Route path="/tourism/*" element={<TourismModuleApp />} />
      </Routes>
  );
}