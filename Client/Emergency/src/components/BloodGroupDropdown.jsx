import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Droplets, Search } from "lucide-react";
import { BLOOD_GROUPS } from "../utils/bloodRequestHelpers";

export default function BloodGroupDropdown({
  value,
  onChange,
  error,
  id = "blood-group-dropdown",
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  const filtered = BLOOD_GROUPS.filter((bg) =>
    bg.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => searchInputRef.current?.focus(), 0);
    }
  }, [open]);

  const handleSelect = (bg) => {
    onChange(bg);
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white flex items-center justify-between gap-2 text-left transition cursor-pointer ${
          error
            ? "border-[#DC2626] ring-2 ring-[#DC2626]/15"
            : open
            ? "border-[#DC2626] ring-2 ring-[#DC2626]/15"
            : "border-[#E5E7EB] hover:border-[#DC2626]/60"
        }`}
      >
        <span className="flex items-center gap-2">
          <Droplets
            className={`w-4 h-4 ${value ? "text-[#DC2626]" : "text-[#6B7280]"}`}
            aria-hidden="true"
          />
          {value ? (
            <span className="font-bold text-[#1F2937]">{value}</span>
          ) : (
            <span className="text-[#9CA3AF]">Search & select blood group...</span>
          )}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#6B7280] transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute z-40 mt-1.5 w-full bg-white border border-[#E5E7EB] rounded-xl shadow-lg overflow-hidden">
          <div className="p-2 border-b border-[#E5E7EB] bg-[#FEF2F2]/40">
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-[#6B7280] absolute left-2.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setOpen(false);
                  } else if (e.key === "Enter" && filtered.length === 1) {
                    e.preventDefault();
                    handleSelect(filtered[0]);
                  }
                }}
                placeholder="Type blood group (e.g., O+, AB-)..."
                aria-label="Search blood groups"
                className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-white border border-[#E5E7EB] rounded-lg"
              />
            </div>
          </div>

          <ul
            role="listbox"
            aria-label="Blood Group Options"
            className="max-h-52 overflow-y-auto py-1"
          >
            {filtered.length === 0 ? (
              <li className="px-3.5 py-2.5 text-xs text-[#6B7280]">
                No matching blood group found.
              </li>
            ) : (
              filtered.map((bg) => {
                const isSelected = value === bg;
                return (
                  <li key={bg}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(bg)}
                      className={`w-full px-3.5 py-2 text-sm flex items-center justify-between transition cursor-pointer ${
                        isSelected
                          ? "bg-[#FEF2F2] text-[#DC2626] font-bold"
                          : "text-[#1F2937] hover:bg-[#FEF2F2]/60"
                      }`}
                    >
                      <span>{bg}</span>
                      {isSelected && <Check className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
