import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList, ShieldCheck } from 'lucide-react';
import AdminIcon from '../components/AdminIcon.jsx';
import AdminPageHeader from '../components/AdminPageHeader.jsx';
import { ADMIN_MODULES } from '../data/adminCatalog.js';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        badge="Administrative Control Center"
        title="Welcome to Admin Dashboard"
        description="Manage registrations and service information across Ahilyanagar Smart City Portal."
        action={
          <Link
            to="/admin/requests"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-1"
          >
            <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Registration Requests</span>
          </Link>
        }
      />

      <section aria-labelledby="admin-modules-heading">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 id="admin-modules-heading" className="text-lg font-bold text-[#1F2937] sm:text-xl">
              Smart City Administrative Modules
            </h2>
            <p className="text-sm text-[#6B7280]">
              Select a service module below to manage category posters and organization registrations.
            </p>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-[#1F2937]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
            8 Modules
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {ADMIN_MODULES.map((mod) => (
            <Link
              key={mod.id}
              to={mod.route}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DC2626] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            >
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#DC2626]/20 bg-[#FEF2F2] text-[#DC2626] transition-colors group-hover:bg-[#DC2626] group-hover:text-white">
                  <AdminIcon iconKey={mod.iconKey} className="h-6 w-6" />
                </div>

                <h3 className="text-base font-bold text-[#1F2937] transition-colors group-hover:text-[#DC2626]">
                  {mod.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
                  {mod.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E5E7EB] pt-3.5 text-xs font-bold text-[#DC2626]">
                <span>Open Module</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
