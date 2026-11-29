import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { ShieldAlert, User, ChevronDown, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Citizen Portal", to: "/citizen-portal" },
  { label: "Civic Services", to: "/civic-services" },
  { label: "Home Services", to: "/home-services" },
  { label: "Emergency Response", to: "/emergency" },
  { label: "Tenders", to: "/tenders" },
  { label: "Helpdesk", to: "/helpdesk" },
];

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Municipal Logo & Portal Title */}
        <NavLink to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-[#DC2626] text-white flex items-center justify-center">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <span className="font-bold tracking-tight text-sm sm:text-base text-[#1F2937]">
            AHILYANAGAR SMART CITY
          </span>
        </NavLink>

        {/* Center: Desktop Navigation Menu */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-[#FEF2F2] text-[#DC2626] font-semibold"
                    : "text-[#1F2937] hover:bg-gray-100"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: User Profile Dropdown & Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[#E5E7EB] hover:bg-[#FEF2F2] text-sm font-medium text-[#1F2937]"
            >
              <User className="w-4 h-4 text-[#DC2626]" />
              <span className="hidden sm:inline">Account</span>
              <ChevronDown className="w-4 h-4 text-[#6B7280]" />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-48 bg-white border border-[#E5E7EB] rounded-xl shadow-lg py-1.5 z-50"
              >
                <NavLink
                  to="/profile"
                  onClick={() => setDropdownOpen(false)}
                  className="block px-4 py-2 text-sm text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                >
                  My Profile
                </NavLink>
                <NavLink
                  to="/my-registrations"
                  onClick={() => setDropdownOpen(false)}
                  className="block px-4 py-2 text-sm text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                >
                  My Registrations
                </NavLink>
                <button
                  type="button"
                  onClick={() => setDropdownOpen(false)}
                  className="w-full text-left px-4 py-2 text-sm text-[#B91C1C] hover:bg-[#FEF2F2]"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-lg border border-[#E5E7EB] text-[#1F2937] hover:bg-[#FEF2F2]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav aria-label="Mobile Navigation" className="lg:hidden bg-white border-t border-[#E5E7EB] px-4 py-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive
                    ? "bg-[#FEF2F2] text-[#DC2626] font-semibold"
                    : "text-[#1F2937] hover:bg-gray-100"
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