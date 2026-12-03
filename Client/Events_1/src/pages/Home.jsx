import React, { useState, useMemo } from "react";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import EventCard from "../components/EventCard";
import CategoryCards from "../components/CategoryCards";
import EventMap from "../components/EventMap";
import PastEvents from "../components/PastEvents";
import { getEventStatus, downloadICS } from "../data/eventsData";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function Home({ events, registeredCount, onSelectEvent, onOpenForm }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("All Months");
  const [selectedYear, setSelectedYear] = useState("All Years");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("earliest");

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedMonth("All Months");
    setSelectedYear("All Years");
    setStatusFilter("All");
  };

  const featuredEvent = useMemo(() => {
    const explicit = events.find((e) => e.featured);
    if (explicit) return explicit;
    const upcoming = events
      .filter((e) => getEventStatus(e.date) === "Upcoming")
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    return upcoming[0] || events[0];
  }, [events]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events
      .filter((ev) => {
        const st = getEventStatus(ev.date);
        if (statusFilter !== "All" && st !== statusFilter) return false;
        if (selectedMonth !== "All Months") {
          const d = new Date(ev.date);
          if (isNaN(d.getTime()) || MONTH_NAMES[d.getMonth()] !== selectedMonth) return false;
        }
        if (selectedYear !== "All Years" && !String(ev.date || "").startsWith(selectedYear)) {
          return false;
        }
        if (q) {
          const haystack = `${ev.title} ${ev.category} ${ev.venue} ${ev.address} ${ev.organizer} ${ev.description}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "latest") return new Date(b.date) - new Date(a.date);
        if (sortBy === "recent") return (b.isUserSubmitted ? 1 : 0) - (a.isUserSubmitted ? 1 : 0);
        return new Date(a.date) - new Date(b.date);
      });
  }, [events, searchQuery, selectedMonth, selectedYear, statusFilter, sortBy]);

  const currentMonthName = MONTH_NAMES[new Date().getMonth()];
  const activeMonthForStat = selectedMonth !== "All Months" ? selectedMonth : currentMonthName;

  const upcomingCount = events.filter((e) => getEventStatus(e.date) !== "Completed").length;
  const pastCount = events.filter((e) => getEventStatus(e.date) === "Completed").length;
  const monthCount = events.filter((e) => {
    const d = new Date(e.date);
    return !isNaN(d.getTime()) && MONTH_NAMES[d.getMonth()] === activeMonthForStat;
  }).length;

  const hasActiveFilter =
    searchQuery.trim() !== "" ||
    selectedMonth !== "All Months" ||
    selectedYear !== "All Years" ||
    statusFilter !== "All";

  return (
    <div>
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        onClearFilters={clearFilters}
      />

      <Stats
        upcomingCount={upcomingCount}
        monthCount={monthCount}
        monthLabel={activeMonthForStat}
        registeredCount={registeredCount}
        pastCount={pastCount}
      />

      {/* Featured Upcoming Event Poster */}
      {featuredEvent && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="bg-gradient-to-r from-[#DC2626] to-[#B91C1C] text-white rounded-2xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block bg-white/15 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Featured Upcoming Event • Sample Demonstration Content
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-3">{featuredEvent.title}</h2>
                <p className="text-red-100 font-medium mt-1">
                  {featuredEvent.tagline || "The District's Grandest Commemoration"}
                </p>
                <p className="text-sm text-white/90 mt-3 leading-relaxed">{featuredEvent.description}</p>
                <div className="mt-4 text-xs text-red-100 space-y-1">
                  <p><strong>Date &amp; Time:</strong> {featuredEvent.date} | {featuredEvent.startTime} – {featuredEvent.endTime}</p>
                  <p><strong>Venue &amp; Address:</strong> {featuredEvent.venue}, {featuredEvent.address}</p>
                  <p><strong>Organizer &amp; Category:</strong> {featuredEvent.organizer} • {featuredEvent.category}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onSelectEvent(featuredEvent)}
                  className="bg-white text-[#DC2626] hover:bg-red-50 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-lg cursor-pointer"
                >
                  View Event Details
                </button>
                <button
                  type="button"
                  onClick={() => downloadICS(featuredEvent)}
                  className="border border-white/60 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-lg cursor-pointer"
                >
                  Add to Calendar
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 min-h-[220px]">
              <img
                src={featuredEvent.image}
                alt={featuredEvent.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Search / Filter Results when filtering or browsing events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#1F2937]">
              {hasActiveFilter ? "Matching Events" : "Featured & Recent Sample Events"}
            </h2>
            <p className="text-xs text-[#6B7280]">
              Showing {filteredEvents.length} of {events.length} frontend sample records
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-[#E5E7EB] rounded-lg px-3 py-2 bg-white"
            >
              <option value="All">All Statuses</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-[#E5E7EB] rounded-lg px-3 py-2 bg-white"
            >
              <option value="earliest">Earliest Event</option>
              <option value="latest">Latest Event</option>
              <option value="recent">Recently Added</option>
            </select>
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="bg-[#FFF7F7] border border-[#FEE2E2] rounded-xl p-8 text-center">
            <p className="font-semibold text-[#1F2937]">No matching events found.</p>
            <p className="text-sm text-[#6B7280] mt-1">Try adjusting your search keyword or clearing active filters.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredEvents.slice(0, hasActiveFilter ? filteredEvents.length : 8).map((ev) => (
              <EventCard key={ev.id} event={ev} onSelectEvent={onSelectEvent} />
            ))}
          </div>
        )}
      </section>

      <CategoryCards events={events} />

      <EventMap />

      <PastEvents />

      {/* Public Event Organizer Registration CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="bg-[#FEF2F2] border border-[#FEE2E2] rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937]">
              Are You Organizing a Public Event in Ahilyanagar?
            </h2>
            <p className="text-[#6B7280] mt-2">
              Bring your celebration, cultural program, community gathering or public activity to the people of Ahilyanagar. Register your event and make it easier for citizens to discover what&apos;s happening across the city.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenForm("Public Event Registration")}
            className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-6 py-3 rounded-xl shrink-0 cursor-pointer"
          >
            Register Your Event
          </button>
        </div>
      </section>
    </div>
  );
}