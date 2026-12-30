import React, { useState } from "react";
import { NAVRATRI_TEMPLES, NAVRATRI_SCHEDULE } from "../data/navratriData";
import { getMapsDirectionsUrl } from "../data/eventsData";
import BackToEventsButton from "../components/BackToEventsButton";
import { MapPin, Star, Plus } from "lucide-react";

const NAVRATRI_IMAGES = {
  banner:
    "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTVsNQWJxYVbcqquyaC3-dgMduqjWQDxMlndBc404SGh9iJ4RVSzHJ7OV-24lnT52RiMNoQEvnZ4zz4vsk",
  garba:
    "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTVsNQWJxYVbcqquyaC3-dgMduqjWQDxMlndBc404SGh9iJ4RVSzHJ7OV-24lnT52RiMNoQEvnZ4zz4vsk",
  dandiya:
    "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSx0IRacsBBlw7u4Debx6OW2GORSFcRVrs5oUbLnFn1pr7W3CC6OLQdLwSsSbHZpLf6rb6yHUF3Kbu_3h4",
  temple:
    "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSWAhpx6iT2MclXzzQ5F6TNztjYr2bwfJY7SAxaUThp4y8RfmhVi4CRuvbj1hlJalpmLoxm-Y0Lwyi_M3Y",
};

function getScheduleImage(ev, index) {
  const title = (ev.title || "").toLowerCase();
  if (title.includes("dandiya")) return NAVRATRI_IMAGES.dandiya;
  if (title.includes("garba") || title.includes("gondhal") || title.includes("cultural")) {
    return NAVRATRI_IMAGES.garba;
  }
  if (title.includes("puja") || title.includes("aarti") || title.includes("ghatasthapana")) {
    return NAVRATRI_IMAGES.temple;
  }
  return index % 2 === 0 ? NAVRATRI_IMAGES.garba : NAVRATRI_IMAGES.dandiya;
}

export default function Navratri({ onOpenForm }) {
  const [selectedDate, setSelectedDate] = useState("All Dates");
  const dates = ["All Dates", ...Array.from(new Set(NAVRATRI_SCHEDULE.map((s) => s.date)))];

  const visibleSchedule =
    selectedDate === "All Dates"
      ? NAVRATRI_SCHEDULE
      : NAVRATRI_SCHEDULE.filter((s) => s.date === selectedDate);

  const handleImgError = (fallbackUrl) => (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallbackUrl;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <BackToEventsButton />
      {/* Banner */}
      <div className="bg-[#FEF2F2] border border-[#FEE2E2] rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="inline-block bg-[#FEE2E2] text-[#DC2626] text-xs font-semibold px-3 py-1 rounded-full">
              Navratri Category • Devi Temples &amp; Garba
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] mt-3">
              Navratri Celebrations in Ahilyanagar
            </h1>
            <p className="text-[#6B7280] mt-2 leading-relaxed">
              Explore Devi temples, Garba nights, traditional Gondhal, aartis and Navratri celebrations across Ahilyanagar.
            </p>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onOpenForm("Navratri Special Event")}
              className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Add Navratri Special Event</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[220px] bg-[#FEF2F2]">
          <img
            src={NAVRATRI_IMAGES.banner}
            alt="Navratri Garba dance celebration poster"
            onError={handleImgError(NAVRATRI_IMAGES.temple)}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* A. Major Devi & Navratri Temples */}
      <section>
        <h2 className="text-2xl font-bold text-[#1F2937] mb-5">
          Major Devi &amp; Navratri Temples
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NAVRATRI_TEMPLES.map((temple, idx) => {
            const cardImg =
              idx % 3 === 0
                ? NAVRATRI_IMAGES.temple
                : idx % 3 === 1
                ? NAVRATRI_IMAGES.garba
                : NAVRATRI_IMAGES.dandiya;

            return (
              <article
                key={temple.id}
                className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 w-full bg-[#FEF2F2] overflow-hidden">
                    <img
                      src={cardImg}
                      alt={temple.name}
                      onError={handleImgError(NAVRATRI_IMAGES.temple)}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-base text-[#1F2937]">{temple.name}</h3>
                      {temple.rating && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold bg-[#FEF2F2] text-[#DC2626] px-2.5 py-0.5 rounded-full shrink-0">
                          <Star className="w-3 h-3 fill-current" />
                          <span>{temple.rating}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-start gap-1.5 text-xs text-[#6B7280] mt-2">
                      <MapPin className="w-3.5 h-3.5 text-[#DC2626] mt-0.5 shrink-0" />
                      <span>{temple.address}</span>
                    </div>

                    {temple.reportedTimings && (
                      <p className="text-xs font-medium text-[#1F2937] mt-1.5">
                        Reported timings: {temple.reportedTimings}
                      </p>
                    )}

                    <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
                      {temple.information}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 border-t border-[#E5E7EB]">
                  <a
                    href={getMapsDirectionsUrl(temple.address, temple.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center w-full bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] font-semibold text-xs py-2 px-3 rounded-lg transition-colors"
                  >
                    Directions in Google Maps
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* B. Navratri Special Events */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-2xl font-bold text-[#1F2937]">
              Navratri Special Events &amp; Daily Schedule
            </h2>
            <p className="text-xs text-[#6B7280] mt-1">
              Filter sample schedule listings by date.
            </p>
          </div>

          <select
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            aria-label="Filter Navratri schedule by date"
            className="border border-[#E5E7EB] rounded-lg px-3 py-2 text-sm bg-white text-[#1F2937]"
          >
            {dates.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleSchedule.map((ev, index) => {
            const imgSrc = getScheduleImage(ev, index);
            return (
              <div
                key={ev.id}
                className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm flex flex-col"
              >
                <div className="h-40 w-full bg-[#FEF2F2] overflow-hidden">
                  <img
                    src={imgSrc}
                    alt={ev.title}
                    onError={handleImgError(NAVRATRI_IMAGES.garba)}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1">
                  <p className="text-xs font-semibold text-[#DC2626]">
                    {ev.date} • {ev.time}
                  </p>
                  <h3 className="font-bold text-[#1F2937] text-base mt-1">{ev.title}</h3>
                  <p className="text-xs font-medium text-[#1F2937] mt-0.5">
                    {ev.templeOrCommunity}
                  </p>
                  <p className="text-xs text-[#6B7280] mt-1">{ev.address}</p>
                  <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
                    {ev.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}