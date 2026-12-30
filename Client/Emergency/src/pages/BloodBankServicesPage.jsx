import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Clock,
  Download,
  Droplet,
  Droplets,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Plus,
  Search,
  X,
} from "lucide-react";
import BloodBankCard from "../components/BloodBankCard";
import RegistrationModal from "../components/RegistrationModal";
import { ENRICHED_BLOOD_BANKS, enrichBloodBankItem } from "../data/bloodBankData";
import { getGoogleMapsSearchUrl, UNVERIFIED_NOTICE } from "../data/emergencyDirectory";
import { downloadBloodRequestReceiptPdf } from "../utils/bloodReceiptPdf";
import {
  BLOOD_REQUEST_STATUSES,
  getEmergencyBasePath,
  loadBloodRequests,
  loadCustomBloodBanks,
  saveCustomBloodBank,
} from "../utils/bloodRequestHelpers";

export default function BloodBankServicesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const basePath = getEmergencyBasePath(location.pathname);

  const [customBanks, setCustomBanks] = useState(() => loadCustomBloodBanks());
  const [search, setSearch] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [savedRequests] = useState(() => loadBloodRequests());

  const items = useMemo(
    () => [...customBanks.map(enrichBloodBankItem), ...ENRICHED_BLOOD_BANKS],
    [customBanks]
  );

  const filtered = items.filter((item) => {
    const q = search.toLowerCase();
    const matchesName =
      item.name.toLowerCase().includes(q) || item.address.toLowerCase().includes(q);
    const matchesAvail =
      availabilityFilter === "All" || item.availability === availabilityFilter;
    return matchesName && matchesAvail;
  });

  const handleApplyForBlood = (bank) => {
    setSelected(null);
    navigate(`${basePath}/blood-banks/apply/${encodeURIComponent(bank.id)}`, {
      state: { bloodBank: bank },
    });
  };

  const handleDemoAdd = (newItem) => {
    const enriched = enrichBloodBankItem(newItem);
    saveCustomBloodBank(enriched);
    setCustomBanks((prev) => [enriched, ...prev]);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1F2937]">Blood Bank Services</h1>
          <p className="text-sm text-[#6B7280]">
            Licensed blood banks and transfusion centres in Ahilyanagar and nearby areas.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="emergency-btn-primary blood-btn-primary inline-flex min-h-[42px] items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Add Blood Bank</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-60">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blood bank by name or area..."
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
          {filtered.map((bank) => (
            <BloodBankCard
              key={bank.id}
              bank={bank}
              onViewDetails={setSelected}
              onApplyForBlood={handleApplyForBlood}
            />
          ))}
        </div>
      )}

      {/* Citizen's Local Session Blood Requests Tracker */}
      {savedRequests.length > 0 && (
        <section
          aria-labelledby="recent-blood-requests-heading"
          className="mt-10 bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2
                id="recent-blood-requests-heading"
                className="text-lg font-bold text-[#1F2937] flex items-center gap-2"
              >
                <span className="emergency-icon-chip inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#FEF2F2] text-[#DC2626] shrink-0">
                  <Droplets className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>My Blood Requests (Demo Session)</span>
              </h2>
              <p className="text-xs text-[#6B7280]">
                Track submitted blood requests, complete pending demo payments, or download receipts.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {savedRequests.map((req) => {
              const isPaid = req.paymentStatus === "DEMO SUCCESSFUL";
              return (
                <div
                  key={req.requestId}
                  className="rounded-xl border border-[#E5E7EB] bg-[#FFF7F7]/50 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="space-y-1 text-xs sm:text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-bold text-[#DC2626]">{req.requestId}</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#FEF2F2] border border-[#DC2626]/30 text-[#B91C1C] text-xs font-bold">
                        {req.bloodGroup} • {req.quantityMl || 400} ml
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          isPaid
                            ? "bg-green-50 text-green-700 border border-green-200"
                            : "bg-amber-50 text-amber-800 border border-amber-200"
                        }`}
                      >
                        {req.requestStatus || BLOOD_REQUEST_STATUSES.SUBMITTED}
                      </span>
                    </div>
                    <p className="text-[#1F2937] font-semibold">
                      Patient: {req.patientName} → {req.bloodBankName}
                    </p>
                    <p className="text-xs text-[#6B7280]">
                      Submitted: {req.submissionDateLabel}
                      {req.transactionId ? ` • Txn ID: ${req.transactionId}` : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {isPaid ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`${basePath}/blood-banks/success/${encodeURIComponent(req.requestId)}`)
                          }
                          className="emergency-btn-secondary blood-btn-secondary inline-flex min-h-[38px] items-center justify-center px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          View Status
                        </button>
                        <button
                          type="button"
                          onClick={() => downloadBloodRequestReceiptPdf(req)}
                          className="emergency-btn-primary blood-btn-primary inline-flex min-h-[38px] items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Download PDF Receipt</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          navigate(`${basePath}/blood-banks/summary/${encodeURIComponent(req.requestId)}`)
                        }
                        className="emergency-btn-primary blood-btn-primary inline-flex min-h-[38px] items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        View Summary & Pay (₹{req.charges?.totalAmount ?? 0})
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <p className="mt-6 text-xs text-[#6B7280] bg-[#FFF7F7] border border-[#E5E7EB] rounded-xl px-4 py-2.5">
        {UNVERIFIED_NOTICE}
      </p>

      <RegistrationModal
        mode="blood-bank"
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onDemoAdd={handleDemoAdd}
      />

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white border border-[#E5E7EB] rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="emergency-icon-badge w-11 h-11 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/25 flex items-center justify-center text-[#DC2626] font-extrabold text-xs shrink-0">
                  <Droplets className="w-4 h-4 mr-0.5" aria-hidden="true" />
                  <span>{selected.logoInitials}</span>
                </div>
                <div>
                  <h2 className="font-bold text-lg text-[#1F2937] leading-snug">
                    {selected.name}
                  </h2>
                  {selected.rating && (
                    <p className="text-xs font-semibold text-[#B91C1C]">★ {selected.rating}</p>
                  )}
                </div>
              </div>
              <button
                type="button"
                aria-label="Close details"
                onClick={() => setSelected(null)}
                className="emergency-icon-action text-[#6B7280] hover:text-[#DC2626] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#6B7280] leading-relaxed">{selected.shortDescription}</p>

            <div className="space-y-2 text-sm text-[#1F2937] bg-[#FEF2F2]/50 border border-[#E5E7EB] rounded-xl p-4">
              <p className="flex items-start gap-2">
                <span className="emergency-icon-chip inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#FEF2F2] text-[#DC2626] shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>
                  <strong>Address:</strong> {selected.address}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <span className="emergency-icon-chip inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#FEF2F2] text-[#DC2626] shrink-0">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>
                  <strong>Contact:</strong> {selected.displayPhone}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <span className="emergency-icon-chip inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#FEF2F2] text-[#DC2626] shrink-0">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>
                  <strong>Email:</strong> {selected.email}
                  {selected.isDemoEmail ? " (Demo)" : ""}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <span className="emergency-icon-chip inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#FEF2F2] text-[#DC2626] shrink-0">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>
                  <strong>Operating Hours:</strong> {selected.operatingHours}
                </span>
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] p-3.5 text-xs">
              {selected.hasInventoryData && selected.availableBloodGroups?.length > 0 ? (
                <div>
                  <p className="font-bold text-[#DC2626] mb-1.5">
                    Demo Inventory (Illustrative Only):
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.availableBloodGroups.map((bg) => (
                      <span
                        key={bg}
                        className="px-2 py-0.5 rounded bg-[#FEF2F2] border border-[#DC2626]/30 text-[#B91C1C] font-bold"
                      >
                        {bg}
                      </span>
                    ))}
                  </div>
                  <p className="text-[#6B7280] mt-1.5">
                    Actual unit availability and cross-match compatibility must be confirmed by the blood bank.
                  </p>
                </div>
              ) : (
                <p className="text-[#6B7280]">
                  <strong className="text-[#1F2937]">Blood Availability:</strong> Availability will be confirmed by the selected blood bank.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <a
                href={getGoogleMapsSearchUrl(`${selected.name} ${selected.address}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="emergency-btn-primary blood-btn-primary inline-flex min-h-[40px] items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Directions</span>
              </a>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="emergency-btn-secondary blood-btn-secondary inline-flex min-h-[40px] items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleApplyForBlood(selected)}
                className="emergency-btn-primary blood-btn-primary inline-flex min-h-[40px] items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                <Droplet className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Apply for Blood</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
