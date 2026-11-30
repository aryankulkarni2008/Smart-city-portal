import React, { useState } from "react";
import { Plus, Megaphone } from "lucide-react";
import AdvertisementCard from "./AdvertisementCard";
import AdvertisementForm from "./AdvertisementForm";

export default function EducationAdvertisementSection({
  advertisements = [],
  verifiedInstitutions = [],
  onSubmitAd,
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [selectedAd, setSelectedAd] = useState(null);

  const todayStr = new Date().toISOString().slice(0, 10);
  const publicAds = advertisements.filter((ad) => {
    const isApproved = ad.approvalStatus === "Approved";
    const validStart = !ad.startDate || ad.startDate <= todayStr;
    const validEnd = !ad.endDate || ad.endDate >= todayStr;
    return isApproved && validStart && validEnd;
  });

  return (
    <section aria-labelledby="edu-ads-heading" className="bg-[#FFF7F7] border-y border-[#FEE2E2] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="edu-ads-heading" className="text-2xl font-bold text-[#1F2937]">
              Education Opportunities &amp; Announcements
            </h2>
            <p className="text-sm text-[#6B7280] mt-1">
              Explore admission announcements, scholarships, fee concessions and educational opportunities.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFormOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Advertisement
          </button>
        </div>

        {publicAds.length === 0 ? (
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-8 text-center space-y-2">
            <Megaphone className="w-7 h-7 text-[#DC2626] mx-auto" />
            <h3 className="text-base font-bold text-[#1F2937]">No Active Approved Announcements</h3>
            <p className="text-xs sm:text-sm text-[#6B7280] max-w-lg mx-auto">
              Verified institutions can submit announcements using Add Advertisement. Items appear publicly once approved and within valid dates.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {publicAds.map((ad) => (
              <AdvertisementCard key={ad._id || ad.id} ad={ad} onViewDetails={setSelectedAd} />
            ))}
          </div>
        )}

        {selectedAd && (
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 text-sm space-y-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#1F2937]">{selectedAd.advertisementTitle}</h3>
              <button type="button" onClick={() => setSelectedAd(null)} className="text-xs font-semibold text-[#DC2626] cursor-pointer">Close</button>
            </div>
            <p className="text-xs text-[#6B7280]">{selectedAd.description}</p>
            {selectedAd.additionalInfo && <p className="text-xs text-[#1F2937]">{selectedAd.additionalInfo}</p>}
          </div>
        )}
      </div>

      <AdvertisementForm
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        verifiedInstitutions={verifiedInstitutions}
        onSubmitAd={onSubmitAd}
      />
    </section>
  );
}