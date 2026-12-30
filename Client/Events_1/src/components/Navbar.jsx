import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, Calendar } from "lucide-react";
import { getEventsBasePath, getEventsHomePath } from "../utils/eventRoutes";

export default function Navbar({ onOpenRegister }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const basePath = getEventsBasePath(pathname);
  const homePath = getEventsHomePath(pathname);

  const navItems = [
    { label: "Home", to: homePath, end: true },
    { label: "Events", to: homePath, end: true },
    { label: "Festivals", to: `${basePath}/festivals` },
    { label: "Public Meetings", to: `${basePath}/public-meetings` },
    { label: "Past Events", to: `${homePath}#past-events`, hashId: "past-events" },
  ];

  const handleItemClick = (item) => {
    setOpen(false);
    if (item.hashId) {
      window.setTimeout(() => {
        document.getElementById(item.hashId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <NavLink to={homePath} end className="flex items-center gap-2.5 font-bold text-[#1F2937]">
          <span className="w-9 h-9 rounded-lg bg-[#DC2626] text-white flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm sm:text-base text-[#1F2937]">Ahilyanagar Smart City</span>
            <span className="block text-[11px] font-medium text-[#DC2626]">Events Module</span>
          </div>
        </NavLink>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              onClick={() => handleItemClick(item)}
              className={({ isActive }) =>
                isActive && !item.to.includes("#")
                  ? "text-[#DC2626] font-semibold"
                  : "text-[#1F2937] hover:text-[#DC2626] transition-colors"
              }
            >
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={onOpenRegister}
            className="bg-[#DC2626] hover:bg-[#B91C1C] text-white px-4 py-2 rounded-lg transition-colors cursor-pointer"
          >
            Register Event
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-[#1F2937] hover:bg-[#FEF2F2]"
          aria-label="Toggle Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-b border-[#E5E7EB] px-4 py-3 space-y-2 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              onClick={() => handleItemClick(item)}
              className="block py-2 text-[#1F2937] hover:text-[#DC2626] font-medium"
            >
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenRegister();
            }}
            className="w-full mt-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white py-2.5 rounded-lg font-medium"
          >
            Register Event
          </button>
        </div>
      )}
    </header>
  );
}