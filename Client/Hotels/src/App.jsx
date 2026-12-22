import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import HotelsFoodPage from './modules/hotels-food/HotelsFoodPage';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/hotels-food" replace />} />
      <Route path="/hotels-food/*" element={<HotelsFoodPage />} />
      <Route path="*" element={<Navigate to="/hotels-food" replace />} />
    </Routes>
  );
}

export default App;
