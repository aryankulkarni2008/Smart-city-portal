import React from "react";
import { Calendar, Clock, MapPin, User } from "lucide-react";
import { getEventStatus, downloadICS } from "../data/eventsData";

const FALLBACK_IMG = "[https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80](https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80)";

export default function EventCard({ event, onSelectEvent, hideImage = false }) {
  const status = event.status || getEventStatus(event.date);

  const badgeStyle =
    status === "Upcoming"
      ? "bg-[#FEF2F2] text-[#DC2626] border-[#FEE2E2]"
      : status === "Ongoing"
      ? "bg-[#DC2626] text-white border-[#DC2626]"
      : "bg-gray-100 text-[#6B7280] border-gray-200";

  return (
    <article className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
      {!hideImage && (
        <div className="relative h-44 w-full bg-[#FFF7F7]">
          <img
            src={event.image || FALLBACK_IMG}
            alt={event.title}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMG;
            }}
            className="w-full h-full object-cover"
          />
          <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeStyle}`}>
            {status}
          </span>
          <span className="absolute top-3 right-3 text-[11px] font-medium bg-white/95 text-[#1F2937] px-2.5 py-1 rounded-full border border-[#E5E7EB]">
            Sample Demo
          </span>
        </div>
      )}

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold text-[#DC2626] uppercase tracking-wide">{event.category}</p>
          <h3 className="text-base font-bold text-[#1F2937] mt-1 line-clamp-2">{event.title}</h3>
          <p className="text-xs text-[#6B7280] mt-2 line-clamp-2">{event.description}</p>

          <div className="mt-3 space-y-1.5 text-xs text-[#1F2937]">
            <div className="flex items-center gap-2 text-[#6B7280]">
              <Calendar className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-2 text-[#6B7280]">
              <Clock className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
              <span>
                {event.startTime}
                {event.endTime ? ` – ${event.endTime}` : ""}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#6B7280]">
              <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
              <span className="line-clamp-1">
                {event.venue} — {event.address}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#6B7280]">
              <User className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
              <span className="line-clamp-1">{event.organizer}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectEvent(event)}
            className="flex-1 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold py-2 px-3 rounded-lg transition-colors cursor-pointer"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={() => downloadICS(event)}
            className="border border-[#E5E7EB] hover:bg-[#FEF2F2] text-[#1F2937] text-xs font-medium py-2 px-3 rounded-lg transition-colors cursor-pointer"
          >
            Add to Calendar
          </button>
        </div>
      </div>
    </article>
  );
}