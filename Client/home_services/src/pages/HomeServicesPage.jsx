import React, { useState } from "react";
import { Briefcase } from "lucide-react";
import SearchBar from "../components/SearchBar";
import ServiceCategoryCard from "../components/ServiceCategoryCard";
import BusinessRegistrationForm from "../components/BusinessRegistrationForm";
import ReviewCard from "../components/ReviewCard";
import ReviewForm from "../components/ReviewForm";
import BookingStatusBadge from "../components/BookingStatusBadge";
import { HOME_SERVICE_CATEGORIES } from "../data/homeServicesDemoData";

export default function HomeServicesPage({
  providers,
  reviews,
  bookings,
  onSelectCategory,
  onAddReview,
}) {
  const [query, setQuery] = useState("");
  const [businessModalOpen, setBusinessModalOpen] = useState(false);

  const normalized = query.trim().toLowerCase();
  const filteredCategories = HOME_SERVICE_CATEGORIES.filter((cat) => {
    if (!normalized) return true;
    const catMatch = cat.name.toLowerCase().includes(normalized) || cat.description.toLowerCase().includes(normalized);
    const providerMatch = providers.some(
      (p) => p.categorySlug === cat.slug && p.businessName.toLowerCase().includes(normalized)
    );
    return catMatch || providerMatch;
  });

  const demoReviews = reviews.filter((r) => r.isDemo);
  const sessionReviews = reviews.filter((r) => !r.isDemo);

  return (
    <div className="bg-white text-[#1F2937]">
      <section className="bg-[#FEF2F2] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-4">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight">
            What Services Do You Need Today in Ahilyanagar?
          </h1>
          <p className="text-sm sm:text-base text-[#6B7280] max-w-3xl">
            From everyday home repairs to expert professional assistance, discover trusted local service providers and get the help you need, right at your doorstep.
          </p>
          <div className="pt-2 max-w-2xl">
            <SearchBar value={query} onChange={setQuery} />
          </div>
        </div>
      </section>

      <section id="home-service-categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#1F2937]">Municipal Service Categories</h2>
            <p className="text-sm text-[#6B7280] mt-1">
              Explore a wide range of local services available across Ahilyanagar. Connect with service providers, compare their details, and book services conveniently.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] border border-[#DC2626]/20">
            Demo listings – Municipal verification status pending.
          </span>
        </div>

        {filteredCategories.length === 0 ? (
          <p className="text-sm text-[#6B7280] py-8 text-center">No matching categories or demo providers found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredCategories.map((cat) => {
              const count = providers.filter((p) => p.categorySlug === cat.slug).length;
              return (
                <ServiceCategoryCard
                  key={cat.slug}
                  category={cat}
                  providerCount={count}
                  onSelect={onSelectCategory}
                />
              );
            })}
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-[#FEF2F2] border border-[#DC2626]/25 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1F2937]">
              Are You a Skilled Local Professional in Ahilyanagar?
            </h2>
            <p className="text-sm text-[#6B7280]">
              Grow your business, connect with local customers, and showcase your skills through the Ahilyanagar Smart City Home Services Portal.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBusinessModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-bold shrink-0 cursor-pointer"
          >
            <Briefcase className="w-4 h-4" />
            Register Your Business
          </button>
        </div>
      </section>

      {bookings.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-xl font-bold text-[#1F2937] mb-3">My Bookings (Current Session Preview)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-white border border-[#E5E7EB] rounded-2xl p-4 text-sm space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold">{b.providerName}</span>
                  <BookingStatusBadge status={b.status} />
                </div>
                <p className="text-xs text-[#6B7280]">{b.serviceName} • {b.date} ({b.slot})</p>
                <p className="text-xs text-[#6B7280]">{b.address}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="home-service-feedback" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div>
          <h2 className="text-xl font-bold text-[#1F2937]">What Citizens Say About Our Services</h2>
          <p className="text-sm text-[#6B7280] mt-1">
            Discover experiences shared by citizens and help others choose the right local professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {demoReviews.map((rev) => (
            <ReviewCard key={rev.id} review={rev} />
          ))}
        </div>

        {sessionReviews.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[#1F2937]">Submitted in This Session (Not Persisted)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {sessionReviews.map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>
          </div>
        )}

        <ReviewForm categories={HOME_SERVICE_CATEGORIES} providers={providers} onAddReview={onAddReview} />
      </section>

      <BusinessRegistrationForm isOpen={businessModalOpen} onClose={() => setBusinessModalOpen(false)} />
    </div>
  );
}