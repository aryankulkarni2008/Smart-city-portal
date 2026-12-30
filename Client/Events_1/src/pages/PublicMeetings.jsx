import React from "react";
import { OFFICIAL_FORUMS, CIVIC_DISCUSSION_TOPICS } from "../data/publicMeetingsData";
import EventCard from "../components/EventCard";
import BackToEventsButton from "../components/BackToEventsButton";
import { ExternalLink } from "lucide-react";

export default function PublicMeetings({ onSelectEvent, onOpenForm }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <BackToEventsButton />
      <div className="bg-[#FEF2F2] border border-[#FEE2E2] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#DC2626] uppercase">Civic Participation</span>
          <h1 className="text-3xl font-extrabold text-[#1F2937] mt-1">
            Public Meetings &amp; Civic Participation in Ahilyanagar
          </h1>
          <p className="text-[#6B7280] mt-1">
            Stay informed about municipal discussions, citizen grievance forums, community meetings and public participation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenForm("Public Meetings")}
          className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-5 py-3 rounded-xl shrink-0 cursor-pointer"
        >
          + Add Public Meeting
        </button>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-[#1F2937] mb-4">Official Municipal &amp; Zilla Parishad Forums</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {OFFICIAL_FORUMS.map((forum) => (
            <div key={forum.id} className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm">
              <p className="text-xs font-semibold text-[#DC2626]">{forum.department}</p>
              <h3 className="text-lg font-bold text-[#1F2937] mt-1">{forum.title}</h3>
              {forum.committee && (
                <p className="text-xs font-medium text-[#1F2937] mt-1">Committee: {forum.committee}</p>
              )}
              <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">{forum.schedule}</p>
              <a
                href={forum.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC2626] hover:underline"
              >
                <span>{forum.linkLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#1F2937] mb-2">Local Civic Discussions (Sample Topics)</h2>
        <p className="text-xs text-[#6B7280] mb-5">Sample civic discussion cards for demonstration purposes.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CIVIC_DISCUSSION_TOPICS.map((item) => (
            <EventCard key={item.id} event={item} onSelectEvent={onSelectEvent} hideImage />
          ))}
        </div>
      </section>
    </div>
  );
}