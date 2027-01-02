import React, { useState } from "react";
import { Search, X } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import { POLICE_STATIONS, UNVERIFIED_NOTICE } from "../data/emergencyDirectory";
import PoliceComplaintForm, { ComplaintSuccess } from "./PoliceComplaintForm";

const PAY_VEHICLE_FINE_URL =
  "https://mahatrafficechallan.gov.in/payechallan/PaymentService.htm?_qc=c9446b0c4aab7607bcef326587d6c0c3";

export default function PoliceStationsPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [complaintStation, setComplaintStation] = useState(null);
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  const filtered = POLICE_STATIONS.filter((station) =>
    station.name.toLowerCase().includes(search.toLowerCase())
  );

  if (submittedComplaint) {
    return (
      <ComplaintSuccess
        complaint={submittedComplaint}
        onReturn={() => {
          setSubmittedComplaint(null);
          setComplaintStation(null);
        }}
      />
    );
  }

  if (complaintStation) {
    return (
      <PoliceComplaintForm
        key={complaintStation.id}
        station={complaintStation}
        onBack={() => setComplaintStation(null)}
        onSuccess={setSubmittedComplaint}
      />
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-[#1F2937]">Police Stations</h1>
        <p className="text-sm text-[#6B7280]">Ahilyanagar city, rural, camp, and MIDC police stations.</p>
      </div>

      <div className="relative max-w-md mb-6">
        <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search police station..."
          className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E5E7EB] text-sm"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-[#6B7280] py-10 text-center">No matching police stations found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((station) => (
            <ServiceCard
              key={station.id}
              item={station}
              onViewDetails={setSelected}
              onRegisterComplaint={setComplaintStation}
              payFineUrl={PAY_VEHICLE_FINE_URL}
            />
          ))}
        </div>
      )}

      <p className="mt-6 text-xs text-[#6B7280] bg-[#FFF7F7] border border-[#E5E7EB] rounded-xl px-4 py-2.5">
        {UNVERIFIED_NOTICE}
      </p>

      {selected && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-start justify-between mb-3">
              <h2 className="font-bold text-lg text-[#1F2937]">{selected.name}</h2>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close modal" className="emergency-icon-action text-[#6B7280] cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-[#6B7280] mb-2"><strong>Address:</strong> {selected.address}</p>
            <p className="text-sm text-[#1F2937] mb-5"><strong>Contact:</strong> {selected.phone}</p>
            <div className="flex justify-end">
              <button type="button" onClick={() => setSelected(null)} className="emergency-btn-primary inline-flex min-h-[40px] items-center justify-center px-4 py-2 rounded-xl bg-[#DC2626] text-white text-sm font-semibold cursor-pointer">Close</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}