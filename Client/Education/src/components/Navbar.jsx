import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Building2 } from "lucide-react";

const NAV_ITEMS = [
  { label: "Education & Schools", to: "/education" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB] shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/education" className="flex items-center gap-2.5 shrink-0">
          <span className="p-2 rounded-xl bg-[#DC2626] text-white">
            <Building2 className="w-5 h-5" />
          </span>
          <div className="leading-tight">
            <span className="block font-extrabold text-sm sm:text-base text-[#1F2937]">
              Ahilyanagar Smart City
            </span>
            <span className="block text-[11px] font-medium text-[#6B7280]">
              Integrated Citizen Portal
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-2">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#DC2626] text-white"
                    : "text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#B91C1C]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-xl border border-[#E5E7EB] text-[#1F2937] hover:bg-[#FEF2F2]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#E5E7EB] bg-white px-4 py-3 space-y-1.5"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#DC2626] text-white"
                    : "text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#B91C1C]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}