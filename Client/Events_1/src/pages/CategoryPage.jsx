import React from "react";
import { useParams } from "react-router-dom";
import EventCard from "../components/EventCard";
import BackToEventsButton from "../components/BackToEventsButton";
import { resolveCategoryFromSlug } from "../utils/eventRoutes";

export default function CategoryPage({ events, onSelectEvent, onOpenForm }) {
  const { slug } = useParams();
  const matchedCategory = resolveCategoryFromSlug(slug);

  if (!matchedCategory) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <BackToEventsButton />
        <div className="bg-[#FEF2F2] border border-[#FEE2E2] rounded-2xl p-8 text-center">
          <span className="text-xs font-semibold text-[#DC2626] uppercase">Category Directory</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] mt-1">
            Event Category Not Found
          </h1>
          <p className="text-sm text-[#6B7280] mt-2">
            No demo events are available for this category. Return to the Events Portal to explore all categories.
          </p>
          <div className="mt-5">
            <BackToEventsButton />
          </div>
        </div>
      </div>
    );
  }

  const categoryEvents = events.filter((e) => e.category === matchedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <BackToEventsButton />

      <div className="bg-[#FEF2F2] border border-[#FEE2E2] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#DC2626] uppercase">Category Directory</span>
          <h1 className="text-3xl font-extrabold text-[#1F2937] mt-1">{matchedCategory}</h1>
          <p className="text-[#6B7280] mt-1">
            Showing {categoryEvents.length} sample demonstration entries in {matchedCategory} across Ahilyanagar.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenForm(matchedCategory)}
          className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-5 py-3 rounded-xl shrink-0 cursor-pointer"
        >
          + Add Event ({matchedCategory})
        </button>
      </div>

      {categoryEvents.length === 0 ? (
        <div className="bg-[#FFF7F7] border border-[#FEE2E2] rounded-2xl p-8 text-center">
          <p className="text-base font-bold text-[#1F2937]">No events currently listed in {matchedCategory}.</p>
          <p className="text-sm text-[#6B7280] mt-1">Use the button above to submit a sample event for this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categoryEvents.map((ev) => (
            <EventCard key={ev.id} event={ev} onSelectEvent={onSelectEvent} />
          ))}
        </div>
      )}
    </div>
  );
}