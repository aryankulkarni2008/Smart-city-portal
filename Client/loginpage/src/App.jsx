import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import AuthLayout from './components/AuthLayout.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import { getAuthenticatedSession } from './services/authService.js';
import AppShell from './components/AppShell.jsx';
import AccountPage from './pages/AccountPage.jsx';
import EmergencyApp from '../../Emergency/src/App.jsx';
import HomeServicesApp from '../../home_services/src/App.jsx';
import HealthcarePage from '../../Healthcare/src/pages/HealthcarePage.jsx';
import EventsApp from '../../Events_1/src/App.jsx';
import EducationApp from '../../Education/src/App.jsx';
import HotelsFoodPage from '../../Hotels/src/modules/hotels-food/HotelsFoodPage.jsx';
import TourismModuleApp from '../../Tourism/src/TourismModuleApp.jsx';
import { PropertyProvider } from '../../properties/src/context/PropertyContext.jsx';
import HousingPropertyPage from '../../properties/src/pages/HousingPropertyPage.jsx';
import CategoryListingPage from '../../properties/src/pages/CategoryListingPage.jsx';
import { AdminProvider } from './admin/context/AdminContext.jsx';
import AdminLoginPage from './admin/pages/AdminLoginPage.jsx';
import AdminModuleRoutes from './admin/AdminModuleRoutes.jsx';

function ProtectedLayout() {
  const session = getAuthenticatedSession();
  const location = useLocation();
  if (!session) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <AppShell />;
}

function PropertiesRoutes() {
  return (
    <PropertyProvider>
      <Routes>
        <Route index element={<HousingPropertyPage />} />
        <Route path="housing-property" element={<HousingPropertyPage />} />
        <Route path="category/:categoryId" element={<CategoryListingPage />} />
      </Routes>
    </PropertyProvider>
  );
}

function PublicAuthRoute({ children }) {
  const session = getAuthenticatedSession();
  return session ? <Navigate to="/emergency" replace /> : children;
}

function AdminAuthScope() {
  return (
    <AdminProvider>
      <Outlet />
    </AdminProvider>
  );
}

export default function App() {
  const session = getAuthenticatedSession();

  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<PublicAuthRoute><Login /></PublicAuthRoute>} />
        <Route path="/register" element={<PublicAuthRoute><Register /></PublicAuthRoute>} />
      </Route>
      <Route element={<AdminAuthScope />}>
        <Route path="/admin-login" element={<AdminLoginPage />} />
        <Route path="/admin/*" element={<AdminModuleRoutes />} />
      </Route>
      <Route element={<ProtectedLayout />}>
        <Route path="/emergency/*" element={<EmergencyApp />} />
        <Route path="/properties/*" element={<PropertiesRoutes />} />
        <Route path="/housing-property" element={<PropertiesRoutes />} />
        <Route path="/housing-property/category/:categoryId" element={<PropertiesRoutes />} />
        <Route path="/category/:categoryId" element={<PropertiesRoutes />} />
        <Route path="/home-services/*" element={<HomeServicesApp />} />
        <Route path="/healthcare" element={<HealthcarePage />} />
        <Route path="/events/*" element={<EventsApp />} />
        <Route path="/education/*" element={<EducationApp />} />
        <Route path="/hotels-food/*" element={<HotelsFoodPage />} />
        <Route path="/tourism/*" element={<TourismModuleApp />} />
        <Route path="/account" element={<AccountPage />} />
      </Route>
      <Route
        path="/"
        element={<Navigate to={session ? '/emergency' : '/login'} replace />}
      />
      <Route
        path="*"
        element={<Navigate to={session ? '/emergency' : '/login'} replace />}
      />
    </Routes>
  );
}
