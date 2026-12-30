import React, { useState } from "react";
import { Plus, Search, X } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import RegistrationModal from "../components/RegistrationModal";
import { AMBULANCE_LISTINGS, UNVERIFIED_NOTICE } from "../data/emergencyDirectory";

export default function AmbulanceServicesPage() {
  const [items, setItems] = useState(AMBULANCE_LISTINGS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const categories = ["All", ...new Set(items.map((i) => i.category).filter(Boolean))];
  const filtered = items.filter((item) => {
    const matchesQuery = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === "All" || item.category === categoryFilter;
    return matchesQuery && matchesCat;
  });

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1F2937]">Ambulance Services</h1>
          <p className="text-sm text-[#6B7280]">Ahilyanagar ambulance & hospital reference directory.</p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="emergency-btn-primary inline-flex min-h-[42px] items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Add Ambulance Service</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-60">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by ambulance or hospital name..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E5E7EB] text-sm"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-[#E5E7EB] px-3 py-2 text-sm bg-white"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-[#6B7280] py-10 text-center">No matching ambulance services found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <ServiceCard key={item.id} item={item} onViewDetails={setSelected} />
          ))}
        </div>
      )}

      <p className="mt-6 text-xs text-[#6B7280] bg-[#FFF7F7] border border-[#E5E7EB] rounded-xl px-4 py-2.5">
        {UNVERIFIED_NOTICE}
      </p>

      <RegistrationModal
        mode="ambulance"
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onDemoAdd={(newItem) => setItems((prev) => [newItem, ...prev])}
      />

      {selected && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-start justify-between mb-3">
              <h2 className="font-bold text-lg text-[#1F2937]">{selected.name}</h2>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close modal" className="emergency-icon-action text-[#6B7280] cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-[#6B7280] mb-2"><strong>Address:</strong> {selected.address}</p>
            {selected.phone && <p className="text-sm text-[#1F2937] mb-2"><strong>Phone:</strong> {selected.phone}</p>}
            {selected.availability && <p className="text-sm text-[#1F2937] mb-2"><strong>Availability:</strong> {selected.availability}</p>}
            {selected.services && <p className="text-sm text-[#1F2937] mb-5"><strong>Services:</strong> {selected.services}</p>}
            <div className="flex justify-end">
              <button type="button" onClick={() => setSelected(null)} className="emergency-btn-primary inline-flex min-h-[40px] items-center justify-center px-4 py-2 rounded-xl bg-[#DC2626] text-white text-sm font-semibold cursor-pointer">Close</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}