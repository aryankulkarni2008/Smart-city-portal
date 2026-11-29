import React, { useState } from "react";
import { Plus, Search, X } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import RegistrationModal from "../components/RegistrationModal";
import { BLOOD_BANK_LISTINGS, UNVERIFIED_NOTICE } from "../data/emergencyDirectory";

export default function BloodBankServicesPage() {
  const [items, setItems] = useState(BLOOD_BANK_LISTINGS);
  const [search, setSearch] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = items.filter((item) => {
    const matchesName = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesAvail = availabilityFilter === "All" || item.availability === availabilityFilter;
    return matchesName && matchesAvail;
  });

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1F2937]">Blood Bank Services</h1>
          <p className="text-sm text-[#6B7280]">Blood banks and centres in Ahilyanagar and nearby areas.</p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Blood Bank
        </button>
      </div>

      <p className="text-xs text-[#6B7280] bg-[#FEF2F2] border border-[#E5E7EB] rounded-xl px-4 py-2.5 mb-6">
        {UNVERIFIED_NOTICE}
      </p>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-60">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blood bank by name..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E5E7EB] text-sm"
          />
        </div>
        <select
          value={availabilityFilter}
          onChange={(e) => setAvailabilityFilter(e.target.value)}
          className="rounded-xl border border-[#E5E7EB] px-3 py-2 text-sm bg-white"
        >
          <option value="All">All Hours</option>
          <option value="Open 24 Hours">Open 24 Hours</option>
          <option value="Verify current hours">Verify current hours</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-[#6B7280] py-10 text-center">No matching blood banks found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <ServiceCard key={item.id} item={item} onViewDetails={setSelected} />
          ))}
        </div>
      )}

      <RegistrationModal
        mode="blood-bank"
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onDemoAdd={(newItem) => setItems((prev) => [newItem, ...prev])}
      />

      {selected && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-start justify-between mb-3">
              <h2 className="font-bold text-lg text-[#1F2937]">{selected.name}</h2>
              <button type="button" onClick={() => setSelected(null)} className="text-[#6B7280] cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-[#6B7280] mb-2"><strong>Address:</strong> {selected.address}</p>
            {selected.phone && <p className="text-sm text-[#1F2937] mb-2"><strong>Phone:</strong> {selected.phone}</p>}
            {selected.rating && <p className="text-sm text-[#1F2937] mb-2"><strong>Rating:</strong> {selected.rating}</p>}
            {selected.availability && <p className="text-sm text-[#1F2937] mb-5"><strong>Availability:</strong> {selected.availability}</p>}
            <div className="flex justify-end">
              <button type="button" onClick={() => setSelected(null)} className="px-4 py-2 rounded-xl bg-[#DC2626] text-white text-sm font-semibold cursor-pointer">Close</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}