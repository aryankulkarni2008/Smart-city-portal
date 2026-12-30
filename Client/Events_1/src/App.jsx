import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EventDetails from "./components/EventDetails";
import EventForm from "./components/EventForm";
import Home from "./pages/Home";
import GaneshFestival from "./pages/GaneshFestival";
import Navratri from "./pages/Navratri";
import Diwali from "./pages/Diwali";
import PublicMeetings from "./pages/PublicMeetings";
import CategoryPage from "./pages/CategoryPage";
import { INITIAL_EVENTS } from "./data/eventsData";

export default function App() {
  const { pathname, hash } = useLocation();
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [registeredCount, setRegisteredCount] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formModal, setFormModal] = useState({ open: false, category: "Public Meetings" });
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, "");
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 4500);
    return () => clearTimeout(t);
  }, [notice]);

  const handleAddEvent = (formData) => {
    const newEntry = {
      id: `USR-${Date.now()}`,
      title: `${formData.title} (Demo Submission)`,
      category: formData.category,
      description: formData.description || "User-supplied frontend demonstration entry (not verified).",
      date: formData.date,
      startTime: formData.startTime || "10:00",
      endTime: formData.endTime || "13:00",
      venue: formData.venue,
      address: formData.address,
      organizer: `${formData.organizer} (User-Provided Demo)`,
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      isDemo: true,
      isUserSubmitted: true,
    };

    setEvents((prev) => [newEntry, ...prev]);
    setRegisteredCount((prev) => prev + 1);
    setFormModal((prev) => ({ ...prev, open: false }));
    setNotice(
      "Frontend demo submission recorded in current browser session. Information is not permanently stored."
    );
  };

  const pageProps = {
    events,
    registeredCount,
    onSelectEvent: (ev) => setSelectedEvent(ev),
    onOpenForm: (category) => setFormModal({ open: true, category }),
  };

  return (
      <div className="min-h-screen flex flex-col bg-white text-[#1F2937]">
        <Navbar onOpenRegister={() => setFormModal({ open: true, category: "Public Event Registration" })} />

        {notice && (
          <div className="bg-[#FEF2F2] border-b border-[#FEE2E2] text-[#B91C1C] px-4 py-3 text-xs sm:text-sm text-center font-semibold">
            {notice}
          </div>
        )}

        <main className="flex-1">
          <Routes>
            <Route index element={<Home {...pageProps} />} />
            <Route path="events" element={<Home {...pageProps} />} />
            <Route path="festivals" element={<GaneshFestival {...pageProps} />} />
            <Route path="ganesh-festival" element={<GaneshFestival {...pageProps} />} />
            <Route path="navratri" element={<Navratri {...pageProps} />} />
            <Route path="diwali" element={<Diwali {...pageProps} />} />
            <Route path="public-meetings" element={<PublicMeetings {...pageProps} />} />
            <Route path="category/ganesh-festival" element={<GaneshFestival {...pageProps} />} />
            <Route path="category/navratri" element={<Navratri {...pageProps} />} />
            <Route path="category/diwali" element={<Diwali {...pageProps} />} />
            <Route path="category/diwali-events" element={<Diwali {...pageProps} />} />
            <Route path="category/public-meetings" element={<PublicMeetings {...pageProps} />} />
            <Route path="category/civic-events" element={<PublicMeetings {...pageProps} />} />
            <Route path="category/:slug" element={<CategoryPage {...pageProps} />} />
            <Route path="*" element={<Home {...pageProps} />} />
          </Routes>
        </main>

        <Footer onOpenRegister={() => setFormModal({ open: true, category: "Public Event Registration" })} />

        {selectedEvent && (
          <EventDetails event={selectedEvent} onClose={() => setSelectedEvent(null)} onNotify={setNotice} />
        )}

        {formModal.open && (
          <EventForm
            category={formModal.category}
            onClose={() => setFormModal((prev) => ({ ...prev, open: false }))}
            onSubmit={handleAddEvent}
          />
        )}
      </div>
  );
}