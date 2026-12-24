import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Building2,
  MapPin,
  Phone,
  Plus,
  MessageCircle,
  X,
} from "lucide-react";
import { POPULAR_LOCALITIES_FOOTER } from "../../data/ahilyanagarPropertyData";
import { getPropertyHomePath, getPropertyCategoryPath } from "../../utils/propertyRoutes";

const EXPLORE_LINKS = [
  { label: "Flats & Apartments", categoryId: "flats-apartments" },
  { label: "Houses & Villas", categoryId: "houses-villas" },
  { label: "Residential Houses", categoryId: "residential-houses" },
  { label: "Land & NA Plots", categoryId: "na-plots-land" },
  { label: "Offices & Showrooms", categoryId: "buildings-offices" },
  { label: "Boys & Girls PG", categoryId: "boys-pg-hostels" },
];

const SERVICE_LINKS = [
  { label: "MahaRERA Agents", categoryId: "maharera-agents" },
  { label: "Builders & Construction", categoryId: "builders-construction" },
  { label: "Retail Shops & Showrooms", categoryId: "retail-shops-showrooms" },
  { label: "Girls PG & Hostels", categoryId: "girls-pg-hostels" },
  { label: "Interior Designers & Architects", categoryId: "builders-construction" },
  { label: "Legal, Loans & Movers", categoryId: "maharera-agents" },
];

const LEGAL_INFO = {
  privacy: {
    title: "Privacy Policy",
    body: "Ahilyanagar Smart City Portal stores any newly submitted property listings locally in your browser's localStorage for demonstration purposes. No personal data is transmitted to an external server.",
  },
  terms: {
    title: "Terms of Use",
    body: "All property listings, rents, sale prices, and contact numbers are provided for informational discovery across Ahilyanagar. Please verify ownership documents and site conditions directly before transacting.",
  },
  maharera: {
    title: "MahaRERA Disclaimer",
    body: "MahaRERA registration numbers listed for real estate agents are displayed for user reference. Buyers and tenants are advised to independently verify project and agent registrations on the official MahaRERA portal.",
  },
};

export default function PropertyFooter({ onPostPropertyClick, onSelectLocality }) {
  const navigate = useNavigate();
  const location = useLocation();
  const homePath = getPropertyHomePath(location.pathname);
  const [legalModal, setLegalModal] = useState(null);

  return (
    <footer className="bg-[#1F2937] text-white mt-16 border-t-4 border-[#DC2626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top 4-column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-gray-700">
          {/* Column 1 — Brand */}
          <div className="space-y-4">
            <Link to={homePath} className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#DC2626] flex items-center justify-center text-white shadow">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-base font-extrabold tracking-tight text-white">
                  Ahilyanagar Properties
                </p>
                <p className="text-[11px] text-gray-400">Smart City Housing Portal</p>
              </div>
            </Link>

            <p className="text-xs text-gray-300 leading-relaxed">
              Ahilyanagar&apos;s trusted portal for buying, renting, PG stays &amp; verified real estate services.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-[#DC2626] flex items-center justify-center text-gray-300 hover:text-white transition"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-[#DC2626] flex items-center justify-center text-gray-300 hover:text-white transition"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://wa.me/919822041901"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-[#DC2626] flex items-center justify-center text-gray-300 hover:text-white transition"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-[#DC2626] flex items-center justify-center text-gray-300 hover:text-white transition"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 — Explore Properties */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Explore Properties
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={getPropertyCategoryPath(item.categoryId, location.pathname)}
                    className="hover:text-[#EF4444] transition inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services & Directory */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Services &amp; Directory
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={getPropertyCategoryPath(item.categoryId, location.pathname)}
                    className="hover:text-[#EF4444] transition inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact & Post Property */}
          <div className="space-y-3.5">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Contact Desk
            </h4>
            <div className="space-y-2 text-xs text-gray-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
                <span>Gulmohar Road, Savedi, Ahilyanagar - 414003</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#EF4444] shrink-0" />
                <a href="tel:+919822041901" className="hover:text-white font-semibold">
                  +91 98220 41901
                </a>
              </p>
            </div>

            <button
              type="button"
              onClick={onPostPropertyClick}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold py-3 px-4 shadow-md transition"
            >
              <Plus className="w-4 h-4" />
              Post Your Property FREE
            </button>
          </div>
        </div>

        {/* Popular Localities in Ahilyanagar */}
        <div className="py-6 border-b border-gray-700">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
            Popular Localities in Ahilyanagar
          </p>
          <div className="flex flex-wrap gap-2">
            {POPULAR_LOCALITIES_FOOTER.map((loc) => (
              <button
                key={loc.name}
                type="button"
                onClick={() => {
                  if (onSelectLocality) {
                    onSelectLocality(loc.name);
                  } else {
                    navigate(`${homePath}?locality=${encodeURIComponent(loc.name)}`);
                  }
                }}
                className="rounded-full bg-gray-800 hover:bg-[#DC2626] text-gray-200 hover:text-white px-3 py-1.5 text-xs font-medium transition"
              >
                {loc.name}
                {loc.pincode ? ` (${loc.pincode})` : ""}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-400">
          <p>© 2026 Ahilyanagar Smart City Portal. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal(LEGAL_INFO.privacy)}
              className="hover:text-white transition"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal(LEGAL_INFO.terms)}
              className="hover:text-white transition"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => setLegalModal(LEGAL_INFO.maharera)}
              className="hover:text-white transition"
            >
              MahaRERA Disclaimer
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-text-heading/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-white text-text-heading rounded-2xl max-w-md w-full p-6 shadow-2xl border border-line"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold">{legalModal.title}</h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1 rounded-lg text-[#6B7280] hover:bg-[#FEE2E2]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#6B7280] leading-relaxed">{legalModal.body}</p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold px-4 py-2"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
