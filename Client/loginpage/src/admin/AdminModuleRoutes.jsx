import { Loader2 } from 'lucide-react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AdminLayout from './components/AdminLayout.jsx';
import { useAdmin } from './context/useAdmin.js';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import AdminEducationPage from './pages/AdminEducationPage.jsx';
import AdminEmergencyPage from './pages/AdminEmergencyPage.jsx';
import AdminEventsPage from './pages/AdminEventsPage.jsx';
import AdminHealthcarePage from './pages/AdminHealthcarePage.jsx';
import AdminHomeServicesPage from './pages/AdminHomeServicesPage.jsx';
import AdminHotelsFoodPage from './pages/AdminHotelsFoodPage.jsx';
import AdminPropertiesPage from './pages/AdminPropertiesPage.jsx';
import AdminRequestsPage from './pages/AdminRequestsPage.jsx';
import AdminTourismPage from './pages/AdminTourismPage.jsx';

function AdminProtectedLayout() {
  const { auth } = useAdmin();
  const location = useLocation();

  if (auth.loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FEF2F2]/50 p-6">
        <div className="flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-6 py-4 shadow-sm">
          <Loader2 className="h-5 w-5 animate-spin text-[#DC2626]" />
          <span className="text-sm font-semibold text-[#1F2937]">
            Loading Admin Module…
          </span>
        </div>
      </div>
    );
  }

  if (!auth.authenticated || auth.admin?.role !== 'admin') {
    return <Navigate to="/admin-login" replace state={{ from: location.pathname }} />;
  }

  return <AdminLayout />;
}

export default function AdminModuleRoutes() {
  return (
    <Routes>
      <Route path="login" element={<Navigate to="/admin-login" replace />} />
      <Route element={<AdminProtectedLayout />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="emergency" element={<AdminEmergencyPage />} />
        <Route path="properties" element={<AdminPropertiesPage />} />
        <Route path="home-services" element={<AdminHomeServicesPage />} />
        <Route path="healthcare" element={<AdminHealthcarePage />} />
        <Route path="events" element={<AdminEventsPage />} />
        <Route path="education" element={<AdminEducationPage />} />
        <Route path="hotels-food" element={<AdminHotelsFoodPage />} />
        <Route path="tourism" element={<AdminTourismPage />} />
        <Route path="requests" element={<AdminRequestsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
