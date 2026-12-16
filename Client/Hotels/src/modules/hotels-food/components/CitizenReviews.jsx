import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2 } from 'lucide-react';
import ReviewModal from './ReviewModal';

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function CitizenReviews({ reviews, onAddReview }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState(false);

  const handleAdd = (review) => {
    onAddReview(review);
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <section id="citizen-reviews" className="bg-surface-soft px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-text-heading sm:text-3xl">
              Citizen Reviews &amp; Experiences
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Verified dining stories and hospitality feedback from Ahilyanagar citizens.
            </p>
          </div>
          {toast && (
            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 shadow-sm">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Thank you! Your review has been published.
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-surface-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary hover:shadow-md"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-primary text-sm font-extrabold text-surface-white">
                    {getInitials(rev.name)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-heading">{rev.name}</h3>
                    <p className="text-xs font-medium text-brand-primary">{rev.place}</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-1" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < rev.rating
                          ? 'fill-brand-primary text-brand-primary'
                          : 'text-line'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-text-muted sm:text-sm">
                  {rev.text}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-6 py-3 text-sm font-bold text-surface-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
          >
            <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
            Give a Review
          </button>
        </div>

        <ReviewModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSubmit={handleAdd}
        />
      </div>
    </section>
  );
}
