import React from "react";
import { useParams, Link } from "react-router-dom";
import { CATEGORIES } from "../data/eventsData";
import EventCard from "../components/EventCard";
import { ArrowLeft } from "lucide-react";

export default function CategoryPage({ events, onSelectEvent, onOpenForm }) {
  const { slug } = useParams();
  const normalizedSlug = (slug || "").toLowerCase();

  const matchedCategory =
    CATEGORIES.find((c) => c.toLowerCase().replace(/\s+/g, "-") === normalizedSlug) ||
    "Cultural Programs";

  const categoryEvents = events.filter((e) => e.category === matchedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC2626] hover:underline">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Events Portal</span>
      </Link>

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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categoryEvents.map((ev) => (
          <EventCard key={ev.id} event={ev} onSelectEvent={onSelectEvent} />
        ))}
      </div>
    </div>
  );
}