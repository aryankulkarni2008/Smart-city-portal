import React, { useState } from "react";
import { Star, ExternalLink, Info } from "lucide-react";
import {
  COMMON_REVIEW_THEMES,
  VISHAL_GANPATI_REFERENCE_RATINGS,
} from "../data/tourismData";

export default function ReviewsSection({
  destinations,
  reviews,
  onAddReview,
  defaultDestinationSlug = "",
}) {
  const [visitorName, setVisitorName] = useState("");
  const [destinationSlug, setDestinationSlug] = useState(
    defaultDestinationSlug || destinations[0]?.slug || ""
  );
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState("");
  const [submittedBanner, setSubmittedBanner] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!visitorName.trim()) {
      setFormError("Please enter your name.");
      return;
    }
    if (!destinationSlug) {
      setFormError("Please select a destination.");
      return;
    }
    const numericRating = Number(rating);
    if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
      setFormError("Please choose a rating between 1 and 5.");
      return;
    }
    if (!title.trim()) {
      setFormError("Please enter a review title.");
      return;
    }
    if (description.trim().length < 10) {
      setFormError("Please write at least 10 characters in your review description.");
      return;
    }

    const targetDest = destinations.find((d) => d.slug === destinationSlug);
    const newEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      destinationSlug,
      destinationName: targetDest?.name || destinationSlug,
      visitorName: visitorName.trim(),
      rating: numericRating,
      title: title.trim(),
      description: description.trim(),
      createdAt: new Date().toLocaleDateString(),
    };

    onAddReview(newEntry);
    setVisitorName("");
    setRating(5);
    setTitle("");
    setDescription("");
    setFormError("");
    setSubmittedBanner(
      "Review added to your current browser session (client-side only; no backend database connected)."
    );
  }

  return (
    <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-7 shadow-sm space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#1F2937]">
          Visitor Reviews & Ratings Reference
        </h2>
        <p className="mt-1 text-sm text-[#6B7280]">
          External reference ratings for Shri Vishal Ganpati Mandir, common visitor themes, and a
          client-side review form.
        </p>
      </div>

      <div className="rounded-xl border border-[#FEE2E2] bg-[#FFF7F7] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-base font-bold text-[#1F2937]">
            Shri Vishal Ganpati Mandir — Reference Ratings
          </h3>
          <span className="text-xs font-medium text-[#6B7280]">
            External platform figures (approximate)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {VISHAL_GANPATI_REFERENCE_RATINGS.map((ref) => (
            <div
              key={ref.source}
              className="rounded-lg border border-[#E5E7EB] bg-white p-3.5 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#B91C1C]">
                  {ref.source}
                </p>
                <p className="mt-1 text-lg font-bold text-[#1F2937]">{ref.ratingText}</p>
                <p className="text-xs text-[#6B7280]">{ref.reviewsText}</p>
              </div>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C]"
              >
                <span>Source link</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-[#FEE2E2]">
          <p className="text-xs font-semibold text-[#1F2937] mb-2">Common Review Themes:</p>
          <div className="flex flex-wrap gap-2">
            {COMMON_REVIEW_THEMES.map((theme) => (
              <span
                key={theme}
                className="rounded-full bg-white border border-[#E5E7EB] px-3 py-1 text-xs font-medium text-[#1F2937]"
              >
                {theme}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-[#E5E7EB] p-4 sm:p-5">
          <h3 className="text-base font-bold text-[#1F2937]">Add a Review</h3>

          <div className="flex items-start gap-2 rounded-lg bg-[#FEF2F2] p-3 text-xs text-[#6B7280]">
            <Info className="h-4 w-4 text-[#DC2626] shrink-0 mt-0.5" />
            <span>
              Client-side only: submitted reviews are stored in browser session storage for this
              session and are not saved to a backend database.
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">
              Visitor Name *
            </label>
            <input
              type="text"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                Select Destination *
              </label>
              <select
                value={destinationSlug}
                onChange={(e) => setDestinationSlug(e.target.value)}
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
              >
                {destinations.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">
                Star Rating (1 to 5) *
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
              >
                {[5, 4, 3, 2, 1].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Star" : "Stars"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">
              Review Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Short summary of your visit"
              className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">
              Review Description *
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Share details about timings, cleanliness, accessibility or atmosphere (min 10 characters)"
              className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none"
            />
          </div>

          {formError && (
            <p className="rounded-lg bg-[#FEE2E2] px-3 py-2 text-xs font-semibold text-[#B91C1C]">
              {formError}
            </p>
          )}

          {submittedBanner && (
            <p className="rounded-lg bg-[#FEF2F2] border border-[#FCA5A5] px-3 py-2 text-xs font-medium text-[#B91C1C]">
              {submittedBanner}
            </p>
          )}

          <button
            type="submit"
            className="rounded-lg bg-[#DC2626] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B91C1C]"
          >
            Submit Review
          </button>
        </form>

        <div className="rounded-xl border border-[#E5E7EB] bg-[#FFF7F7] p-4 sm:p-5 space-y-3">
          <h3 className="text-base font-bold text-[#1F2937]">
            Your Submitted Reviews ({reviews.length})
          </h3>

          {reviews.length === 0 ? (
            <p className="text-sm text-[#6B7280] py-6 text-center">
              No user-submitted reviews yet. Use the form to add a review during this session.
            </p>
          ) : (
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="rounded-lg border border-[#E5E7EB] bg-white p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#B91C1C]">{rev.destinationName}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F2937]">
                      <Star className="h-3.5 w-3.5 fill-[#DC2626] text-[#DC2626]" />
                      {rev.rating}/5
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#1F2937]">{rev.title}</h4>
                  <p className="text-xs text-[#6B7280] leading-relaxed">{rev.description}</p>
                  <p className="text-[11px] text-[#6B7280]">
                    By {rev.visitorName} • {rev.createdAt}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}