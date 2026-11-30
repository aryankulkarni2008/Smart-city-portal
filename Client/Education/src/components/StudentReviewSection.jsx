import React from "react";
import ReviewCard from "./ReviewCard";
import ReviewForm from "./ReviewForm";

export default function StudentReviewSection({ reviews = [], institutions = [], onSubmitReview }) {
  const visibleReviews = reviews.filter((r) => !r.moderationStatus || r.moderationStatus === "Approved");

  return (
    <section aria-labelledby="edu-reviews-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div>
        <h2 id="edu-reviews-heading" className="text-2xl font-bold text-[#1F2937]">
          Student Reviews &amp; Experiences
        </h2>
        <p className="text-sm text-[#6B7280] mt-1">
          Share your educational experience and help other students make better decisions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleReviews.slice(0, 3).map((rev) => (
          <ReviewCard key={rev._id || rev.id} review={rev} />
        ))}
      </div>

      <ReviewForm institutions={institutions} onSubmitReview={onSubmitReview} />
    </section>
  );
}