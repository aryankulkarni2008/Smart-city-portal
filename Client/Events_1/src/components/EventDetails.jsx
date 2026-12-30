import React from "react";
import { X, Calendar, Clock, MapPin, User, Share2, Copy, ExternalLink } from "lucide-react";
import { getEventStatus, getMapsDirectionsUrl, downloadICS } from "../data/eventsData";

const FALLBACK_IMG = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80";

export default function EventDetails({ event, onClose, onNotify }) {
  if (!event) return null;
  const status = event.status || getEventStatus(event.date);
  const fullAddress = `${event.venue ? event.venue + ", " : ""}${event.address || "Ahilyanagar, Maharashtra"}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      onNotify?.("Address copied to clipboard.");
    } catch {
      onNotify?.("Could not copy address automatically.");
    }
  };

  const handleShare = async () => {
    const summary = `${event.title} (${event.date}) - ${fullAddress}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: event.title, text: summary, url: window.location.href });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${summary} ${window.location.href}`);
      onNotify?.("Event link and details copied for sharing.");
    } catch {
      onNotify?.("Share unavailable in this browser.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-2xl w-full overflow-hidden shadow-xl my-8">
        <div className="relative h-56 bg-[#FEF2F2]">
          <img
            src={event.image || FALLBACK_IMG}
            alt={event.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMG;
            }}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute top-3 right-3 bg-white/95 text-[#1F2937] hover:text-[#DC2626] p-2 rounded-full shadow"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="absolute bottom-3 left-3 bg-[#DC2626] text-white text-xs font-semibold px-3 py-1 rounded-full">
            {status} • Sample Demo Data
          </span>
        </div>

        <div className="p-6 space-y-4 text-sm">
          <div>
            <p className="text-xs font-semibold text-[#DC2626] uppercase">{event.category}</p>
            <h2 className="text-2xl font-bold text-[#1F2937] mt-1">{event.title}</h2>
          </div>

          <p className="text-[#6B7280] leading-relaxed">{event.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FFF7F7] border border-[#FEE2E2] rounded-xl p-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#DC2626]" />
              <span><strong>Date:</strong> {event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#DC2626]" />
              <span><strong>Time:</strong> {event.startTime}{event.endTime ? ` – ${event.endTime}` : ""}</span>
            </div>
            <div className="flex items-start gap-2 sm:col-span-2">
              <MapPin className="w-4 h-4 text-[#DC2626] mt-0.5 shrink-0" />
              <span><strong>Venue &amp; Address:</strong> {fullAddress}</span>
            </div>
            <div className="flex items-center gap-2 sm:col-span-2">
              <User className="w-4 h-4 text-[#DC2626]" />
              <span><strong>Organizer:</strong> {event.organizer}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => downloadICS(event)}
              className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-4 py-2 rounded-lg cursor-pointer"
            >
              Add to Calendar (.ics)
            </button>
            <a
              href={getMapsDirectionsUrl(fullAddress, event.title)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#E5E7EB] hover:bg-[#FEF2F2] text-[#1F2937] font-medium px-4 py-2 rounded-lg"
            >
              <span>Google Maps Directions</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-1.5 border border-[#E5E7EB] hover:bg-[#FEF2F2] text-[#1F2937] font-medium px-3 py-2 rounded-lg cursor-pointer"
            >
              <Copy className="w-4 h-4" />
              <span>Copy Address</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 border border-[#E5E7EB] hover:bg-[#FEF2F2] text-[#1F2937] font-medium px-3 py-2 rounded-lg cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Event</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}