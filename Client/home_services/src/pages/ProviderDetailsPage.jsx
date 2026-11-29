import React from "react";
import { ArrowLeft, Star, MapPin, Clock, Phone, Mail } from "lucide-react";
import ReviewCard from "../components/ReviewCard";

export default function ProviderDetailsPage({
  provider,
  reviews = [],
  onBack,
  onRequestService,
  onBookNow,
}) {
  if (!provider) return null;

  const providerReviews = reviews.filter((r) => r.providerName === provider.businessName);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white text-[#1F2937] space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:text-[#B91C1C] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Services
      </button>

      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded bg-[#FEF2F2] text-[#B91C1C] mb-1.5">
              {provider.badgeLabel} • {provider.verificationStatus}
            </span>
            <h1 className="text-2xl font-extrabold text-[#1F2937]">{provider.businessName}</h1>
            <p className="text-sm text-[#6B7280]">Owner: {provider.ownerName} • Category: {provider.categoryName}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold bg-[#FEF2F2] px-3 py-1.5 rounded-xl text-[#1F2937]">
            <Star className="w-4 h-4 text-[#DC2626] fill-[#DC2626]" />
            {provider.rating} ({provider.reviewsCount} reviews)
          </span>
        </div>

        <p className="text-sm text-[#1F2937]">{provider.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E5E7EB] text-sm">
          <div className="space-y-2">
            <h2 className="font-bold text-[#1F2937]">Contact Information</h2>
            <p className="flex items-center gap-2 text-[#6B7280]"><Phone className="w-4 h-4 text-[#DC2626]" /> {provider.phone}</p>
            <p className="flex items-center gap-2 text-[#6B7280]"><Mail className="w-4 h-4 text-[#DC2626]" /> {provider.email}</p>
            <p className="flex items-start gap-2 text-[#6B7280]"><MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" /> {provider.address}</p>
          </div>

          <div className="space-y-2">
            <h2 className="font-bold text-[#1F2937]">Service Information</h2>
            <p><strong>Starting Fee:</strong> ₹{provider.startingFee} ({provider.pricingType})</p>
            <p className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#DC2626]" /> {provider.workingHours} ({provider.workingDays})</p>
            <p><strong>Home Visit:</strong> {provider.homeVisit ? "Available" : "Check with provider"}</p>
            <p><strong>Service Area:</strong> {(provider.serviceAreas || [provider.locality]).join(", ")}</p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onRequestService(provider)}
            className="px-4 py-2.5 rounded-xl bg-[#FEF2F2] hover:bg-[#DC2626] hover:text-white text-[#B91C1C] text-sm font-semibold transition cursor-pointer"
          >
            Request Service
          </button>
          <button
            type="button"
            onClick={() => onBookNow(provider)}
            className="px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#1F2937]">Provider Reviews</h2>
        {providerReviews.length === 0 ? (
          <p className="text-sm text-[#6B7280]">No reviews listed for this demo provider yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {providerReviews.map((rev) => (
              <ReviewCard key={rev.id} review={rev} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}