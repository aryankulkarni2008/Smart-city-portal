import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  ClipboardCheck,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import chandBibiMahalImg from '../../../../Tourism/src/assets/tourism-photos/chand-bibi-mahal.jpg';
import DomeLogo from '../../components/DomeLogo.jsx';
import AdminFormField from '../components/AdminFormField.jsx';
import AdminSubmitButton from '../components/AdminSubmitButton.jsx';
import { useAdmin } from '../context/useAdmin.js';
import { loginAdmin } from '../services/adminApi.js';
import { validateEmailField } from '../utils/adminValidators.js';

export default function AdminLoginPage() {
  const { auth, setAuthenticatedAdmin } = useAdmin();
  const navigate = useNavigate();
  const location = useLocation();

  const requestedFrom = location.state?.from;
  const redirectTo =
    typeof requestedFrom === 'string' &&
    requestedFrom.startsWith('/admin') &&
    requestedFrom !== '/admin-login'
      ? requestedFrom
      : '/admin';

  const [values, setValues] = useState({ email: '', password: '' });
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  if (!auth.loading && auth.authenticated && auth.admin?.role === 'admin') {
    return <Navigate to={redirectTo} replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setFormError('');
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = {};
    const emailErr = validateEmailField(values.email);
    if (emailErr) nextErrors.email = emailErr;
    if (!values.password) nextErrors.password = 'Password is required.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    setFormError('');
    try {
      const data = await loginAdmin({
        email: values.email.trim(),
        password: values.password,
        remember,
      });
      if (!data.admin || data.admin.role !== 'admin') {
        setFormError('Unauthorized account. Administrator privileges are required.');
        return;
      }
      setAuthenticatedAdmin(data.admin);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      if (err.errors && Object.keys(err.errors).length > 0) {
        setErrors((prev) => ({ ...prev, ...err.errors }));
      }
      if (err.status === 401) {
        setFormError('Invalid email or password.');
      } else if (err.status === 403) {
        setFormError(err.message || 'Unauthorized account. Administrator privileges are required.');
      } else if (!err.status || err.status >= 500) {
        setFormError(
          'Unable to connect to the authentication server. Please ensure the backend service is running and try again.'
        );
      } else {
        setFormError(err.message || 'Authentication failed. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FEF2F2]/60 flex flex-col">
      <header className="border-b border-[#E5E7EB] bg-white shadow-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DC2626]/20 bg-[#FEF2F2] text-[#DC2626]">
              <DomeLogo className="h-7 w-7" />
            </span>
            <span className="truncate text-sm font-bold tracking-tight text-[#1F2937] sm:text-base">
              Ahilyanagar Smart City Portal
            </span>
          </div>

          <Link
            to="/emergency"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#1F2937] transition-colors hover:border-[#DC2626]/40 hover:bg-[#FEF2F2] hover:text-[#B91C1C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Back to Citizen Portal</span>
            <span className="sm:hidden">Portal</span>
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-xl lg:grid-cols-12">
          {/* Left Section: Smart City Branding */}
          <section className="relative flex flex-col justify-between gap-8 overflow-hidden bg-[#FEF2F2] p-6 sm:p-10 lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#DC2626]/5"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-12 h-56 w-56 rounded-full border-[20px] border-[#DC2626]/5"
            />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#DC2626]/20 bg-white text-[#DC2626] shadow-sm">
                  <DomeLogo className="h-11 w-11" />
                </div>
                <div>
                  <p className="text-xs font-extrabold tracking-widest text-[#DC2626] uppercase">
                    ADMINISTRATION &amp; MANAGEMENT
                  </p>
                  <h1 className="mt-0.5 text-xl font-extrabold tracking-tight text-[#1F2937] sm:text-2xl">
                    AHILYANAGAR SMART CITY PORTAL
                  </h1>
                </div>
              </div>

              {/* Chand Bibi Mahal Heritage Visual */}
              <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-md">
                <div className="relative h-48 w-full sm:h-56">
                  <img
                    src={chandBibiMahalImg}
                    alt="Chand Bibi Mahal, Ahilyanagar"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1F2937]/80 via-[#1F2937]/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-3 py-1 text-[11px] font-bold tracking-wide uppercase">
                      <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Ahilyanagar Heritage &amp; Governance
                    </span>
                    <p className="mt-1.5 text-sm font-semibold text-white/95">
                      Chand Bibi Mahal · Municipal Administration Hub
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-lg font-bold leading-snug text-[#1F2937] sm:text-xl">
                  Empowering Smart Governance Through Digital Innovation
                </p>
                <p className="text-sm leading-relaxed text-[#6B7280]">
                  This portal provides authorized administrators with centralized management of city services, institutional onboarding, and citizen registrations across Ahilyanagar.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white/90 p-3 shadow-xs">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FEF2F2] text-[#DC2626]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[#1F2937]">
                    Role-Protected Administrative Access
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white/90 p-3 shadow-xs">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FEF2F2] text-[#DC2626]">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[#1F2937]">
                    Centralized Service Verification
                  </span>
                </div>
              </div>
            </div>

            <p className="relative z-10 border-t border-[#DC2626]/20 pt-4 text-xs font-semibold text-[#1F2937]">
              Official Administrative Portal · Ahilyanagar Municipal Corporation
            </p>
          </section>

          {/* Right Section: Admin Authentication Card */}
          <section className="flex items-center justify-center bg-white p-6 sm:p-10 lg:col-span-6 lg:p-12">
            <div className="w-full max-w-md">
              <div className="mb-7">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DC2626] text-white shadow-sm">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1F2937] sm:text-3xl">
                  Admin Login
                </h2>
                <p className="mt-1.5 text-sm text-[#6B7280]">
                  Sign in to access the administration dashboard.
                </p>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-3.5 text-sm font-medium text-[#B91C1C]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <AdminFormField
                  id="admin-login-email"
                  name="email"
                  type="email"
                  label="Email Address"
                  icon={Mail}
                  placeholder="Enter administrator email address"
                  value={values.email}
                  onChange={handleChange}
                  error={errors.email}
                />

                <AdminFormField
                  id="admin-login-password"
                  name="password"
                  type="password"
                  label="Password"
                  icon={Lock}
                  placeholder="Enter your password"
                  value={values.password}
                  onChange={handleChange}
                  error={errors.password}
                />

                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="admin-remember-me"
                    className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#1F2937]"
                  >
                    <input
                      id="admin-remember-me"
                      type="checkbox"
                      checked={remember}
                      onChange={(event) => setRemember(event.target.checked)}
                      className="h-4 w-4 rounded border-[#E5E7EB] accent-[#DC2626] cursor-pointer"
                    />
                    <span>Remember me</span>
                  </label>
                </div>

                <div className="pt-1">
                  <AdminSubmitButton
                    loading={submitting}
                    loadingText="Signing In…"
                  >
                    Sign In
                  </AdminSubmitButton>
                </div>
              </form>

              <p className="mt-6 border-t border-[#E5E7EB] pt-5 text-center text-xs text-[#6B7280]">
                Restricted to authorized Ahilyanagar Smart City Portal administrators.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
