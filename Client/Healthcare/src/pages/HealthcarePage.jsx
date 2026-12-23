import { Droplets, Phone, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import AddServiceModal from '../components/healthcare/AddServiceModal';
import AppointmentBookingFlow from '../components/healthcare/booking/AppointmentBookingFlow';
import CategoryDetailModal from '../components/healthcare/CategoryDetailModal';
import CategoryGrid from '../components/healthcare/CategoryGrid';
import DiagnosticBookingFlow from '../components/healthcare/diagnostic/DiagnosticBookingFlow';
import HealthcareFooter from '../components/healthcare/HealthcareFooter';
import HealthCampsSection from '../components/healthcare/HealthCampsSection';
import HealthMap from '../components/healthcare/HealthMap';
import HeroSection from '../components/healthcare/HeroSection';
import MyAppointments from '../components/healthcare/MyAppointments';
import StatsPosters from '../components/healthcare/StatsPosters';
import SundaySpecialistSection from '../components/healthcare/SundaySpecialistSection';
import Toast from '../components/healthcare/Toast';
import { INITIAL_HEALTHCARE_DATA } from '../data/healthcare';
import {
  BOOKING_CATEGORIES,
  loadBookedSlots,
  saveBookedSlot,
} from '../utils/appointmentBookingHelpers';
import {
  loadDiagnosticBookedSlots,
  saveDiagnosticBookedSlot,
} from '../utils/diagnosticBookingHelpers';
import { getNextSunday, MAX_SLOTS_PER_SUNDAY } from '../utils/healthcareHelpers';

const APPOINTMENTS_STORAGE_KEY = 'ahilyanagar_healthcare_appointments_v1';

function getSlotsStorageKey(sundayIsoKey) {
  return `ahilyanagar_sunday_slots_${sundayIsoKey}`;
}

/**
 * Main "Right Healthcare" page for Ahilyanagar Smart City Management System.
 */
export default function HealthcarePage() {
  const [categoriesState, setCategoriesState] = useState(INITIAL_HEALTHCARE_DATA);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeBookingCategory, setActiveBookingCategory] = useState(null);
  const [diagnosticBookingOpen, setDiagnosticBookingOpen] = useState(false);
  const [bookingInitialSearch, setBookingInitialSearch] = useState('');
  const [scrollToFacilityId, setScrollToFacilityId] = useState(null);
  const [bookedSlots, setBookedSlots] = useState(() => loadBookedSlots());
  const [diagnosticBookedSlots, setDiagnosticBookedSlots] = useState(() =>
    loadDiagnosticBookedSlots()
  );

  const [addServiceOpen, setAddServiceOpen] = useState(false);
  const [addServiceCategory, setAddServiceCategory] = useState('hospitals');

  const [bloodBankModalOpen, setBloodBankModalOpen] = useState(false);

  const [filters, setFilters] = useState({
    query: '',
    category: 'all',
    area: 'all',
    specialty: 'all',
  });
  const [activeQuickFilter, setActiveQuickFilter] = useState(null);
  const [doctorSearchMode, setDoctorSearchMode] = useState(false);
  const [focusedFacility, setFocusedFacility] = useState(null);
  const [toast, setToast] = useState(null);

  const searchInputRef = useRef(null);

  const nextSundayKey = useMemo(() => getNextSunday(new Date()).isoKey, []);

  const [appointments, setAppointments] = useState(() => {
    try {
      const raw = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [bookedSlotsCount, setBookedSlotsCount] = useState(() => {
    try {
      const raw = localStorage.getItem(getSlotsStorageKey(nextSundayKey));
      const parsed = raw ? Number(raw) : 0;
      return Number.isFinite(parsed)
        ? Math.min(Math.max(0, parsed), MAX_SLOTS_PER_SUNDAY)
        : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    if (!bloodBankModalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setBloodBankModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bloodBankModalOpen]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const allFacilities = useMemo(
    () => Object.values(categoriesState).flat(),
    [categoriesState]
  );

  const allSpecialties = useMemo(() => {
    const set = new Set();
    allFacilities.forEach((item) => {
      const specs = item.specialties || item.vaccines || item.organsHandled || [];
      specs.forEach((s) => set.add(s));
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [allFacilities]);

  const highlightedCategories = useMemo(() => {
    if (activeQuickFilter === 'doctors' || activeQuickFilter === 'hospitals') {
      return ['hospitals'];
    }
    if (activeQuickFilter === 'diagnostics_pathology') {
      return ['diagnostics', 'pathology'];
    }
    if (activeQuickFilter === 'vaccination') {
      return ['vaccination'];
    }
    return [];
  }, [activeQuickFilter]);

  const handleToggleQuickFilter = (key) => {
    if (key === 'blood_banks') {
      setBloodBankModalOpen(true);
      return;
    }

    if (activeQuickFilter === key) {
      setActiveQuickFilter(null);
      setDoctorSearchMode(false);
      return;
    }

    setActiveQuickFilter(key);

    if (key === 'doctors') {
      setDoctorSearchMode(true);
      searchInputRef.current?.focus();
      document.getElementById('hospitals')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setDoctorSearchMode(false);

    if (key === 'hospitals') {
      setActiveCategory('hospitals');
      setScrollToFacilityId(null);
    } else if (key === 'diagnostics_pathology') {
      document.getElementById('diagnostics')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (key === 'vaccination') {
      setActiveCategory('vaccination');
      setScrollToFacilityId(null);
    }
  };

  const handleSelectSearchResult = (facility) => {
    if (facility.category === 'diagnostics') {
      setBookingInitialSearch(facility.name);
      setDiagnosticBookingOpen(true);
      return;
    }
    if (BOOKING_CATEGORIES.includes(facility.category)) {
      setBookingInitialSearch(facility.name);
      setActiveBookingCategory(facility.category);
      return;
    }
    setActiveCategory(facility.category);
    setScrollToFacilityId(facility.id);
  };

  const handleOpenCategory = (categoryKey) => {
    if (categoryKey === 'diagnostics') {
      setBookingInitialSearch('');
      setDiagnosticBookingOpen(true);
      return;
    }
    if (BOOKING_CATEGORIES.includes(categoryKey)) {
      setBookingInitialSearch('');
      setActiveBookingCategory(categoryKey);
      return;
    }
    setActiveCategory(categoryKey);
    setScrollToFacilityId(null);
  };

  const handleDiagnosticBookingCompleted = useCallback(
    (booking) => {
      const slotKey = saveDiagnosticBookedSlot(
        booking.centerId,
        booking.appointmentDate,
        booking.appointmentTime
      );
      setDiagnosticBookedSlots((prev) => (prev.includes(slotKey) ? prev : [...prev, slotKey]));

      setAppointments((prev) => {
        if (prev.some((item) => item.bookingId === booking.bookingId)) {
          return prev;
        }
        const next = [booking, ...prev];
        try {
          localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
        return next;
      });

      showToast(`Diagnostic booking ${booking.bookingId} confirmed!`, 'success');
    },
    [showToast]
  );

  const handleCategoryBookingCompleted = useCallback((appointment) => {
    const slotKey = saveBookedSlot(
      appointment.doctorId,
      appointment.appointmentDate,
      appointment.appointmentTime
    );
    setBookedSlots((prev) => (prev.includes(slotKey) ? prev : [...prev, slotKey]));

    setAppointments((prev) => {
      if (prev.some((item) => item.appointmentId === appointment.appointmentId)) {
        return prev;
      }
      const next = [appointment, ...prev];
      try {
        localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });

    showToast(`Appointment ${appointment.appointmentId} confirmed!`, 'success');
  }, [showToast]);

  const handleOpenAddService = (categoryKey) => {
    setAddServiceCategory(categoryKey);
    setAddServiceOpen(true);
  };

  const handleAddServiceSubmit = (categoryKey, record) => {
    setCategoriesState((prev) => ({
      ...prev,
      [categoryKey]: [record, ...(prev[categoryKey] || [])],
    }));
    showToast('Service added successfully', 'success');
  };

  const handleBookingConfirmed = (appointment) => {
    setAppointments((prev) => {
      const next = [appointment, ...prev];
      try {
        localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });

    setBookedSlotsCount((prev) => {
      const nextCount = Math.min(prev + 1, MAX_SLOTS_PER_SUNDAY);
      try {
        localStorage.setItem(getSlotsStorageKey(nextSundayKey), String(nextCount));
      } catch {
        // Ignore storage errors
      }
      return nextCount;
    });

    showToast('Appointment & payment confirmed!', 'success');
  };

  const handleShowOnMap = (facility) => {
    setFocusedFacility(facility);
    document.getElementById('map')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSelectZoneFromFooter = (zone) => {
    setFilters((prev) => ({ ...prev, area: zone }));
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    showToast(`Filtered services by zone: ${zone}`, 'success');
  };

  return (
    <div className="min-h-screen bg-white text-[#1F2937]">
      <Toast toast={toast} onDismiss={dismissToast} />

      {diagnosticBookingOpen ? (
        <main>
          <DiagnosticBookingFlow
            initialSearch={bookingInitialSearch}
            initialArea={filters.area}
            bookedSlots={diagnosticBookedSlots}
            onCloseToMain={() => {
              setDiagnosticBookingOpen(false);
              setBookingInitialSearch('');
            }}
            onBookingCompleted={handleDiagnosticBookingCompleted}
          />
        </main>
      ) : activeBookingCategory ? (
        <main>
          <AppointmentBookingFlow
            category={activeBookingCategory}
            initialSearch={bookingInitialSearch}
            initialArea={filters.area}
            bookedSlots={bookedSlots}
            onCloseToMain={() => {
              setActiveBookingCategory(null);
              setBookingInitialSearch('');
            }}
            onAppointmentCompleted={handleCategoryBookingCompleted}
          />
        </main>
      ) : (
        <main>
          {/* 1. Hero */}
        <HeroSection
          filters={filters}
          onFiltersChange={setFilters}
          allFacilities={allFacilities}
          allSpecialties={allSpecialties}
          activeQuickFilter={activeQuickFilter}
          onToggleQuickFilter={handleToggleQuickFilter}
          doctorSearchMode={doctorSearchMode}
          searchInputRef={searchInputRef}
          onSelectResult={handleSelectSearchResult}
        />

        {/* 2. Stats Posters */}
        <StatsPosters />

        {/* 3. Comprehensive Healthcare Services (8 boxes) */}
        <CategoryGrid
          categoriesState={categoriesState}
          highlightedCategories={highlightedCategories}
          onOpenCategory={handleOpenCategory}
          onOpenAddService={handleOpenAddService}
        />

        {/* 4. Sunday Visiting Specialist */}
        <SundaySpecialistSection
          bookedCount={bookedSlotsCount}
          onBookingConfirmed={handleBookingConfirmed}
          onShowToast={showToast}
        />

        {/* 5. Your Appointments */}
        <MyAppointments appointments={appointments} />

        {/* 6. Ahilyanagar GIS Map */}
        <HealthMap
          allFacilities={allFacilities}
          focusedFacility={focusedFacility}
        />

        {/* 7. Upcoming Free Civic Health Camps */}
        <HealthCampsSection />
        </main>
      )}

      {/* 8. Footer */}
      <HealthcareFooter onSelectZone={handleSelectZoneFromFooter} />

      {/* Category Detail Modal */}
      <CategoryDetailModal
        isOpen={Boolean(activeCategory)}
        activeCategory={activeCategory}
        facilities={activeCategory ? categoriesState[activeCategory] || [] : []}
        globalFilters={filters}
        scrollToFacilityId={scrollToFacilityId}
        onClose={() => {
          setActiveCategory(null);
          setScrollToFacilityId(null);
        }}
        onShowOnMap={handleShowOnMap}
        onShowToast={showToast}
      />

      {/* Reusable Add Service Modal */}
      <AddServiceModal
        isOpen={addServiceOpen}
        activeCategory={addServiceCategory}
        onClose={() => setAddServiceOpen(false)}
        onSubmit={handleAddServiceSubmit}
      />

      {/* Blood Banks Information Modal (no invented records) */}
      {bloodBankModalOpen && (
        <div
          className="fixed inset-0 z-[65] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setBloodBankModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blood-bank-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl overflow-hidden animate-modal-in"
          >
            <div className="px-5 py-4 bg-[#DC2626] text-white flex items-center justify-between">
              <h3 id="blood-bank-modal-title" className="text-base font-bold flex items-center gap-2">
                <Droplets className="w-5 h-5" aria-hidden="true" />
                <span>Ahilyanagar Blood Bank Information</span>
              </h3>
              <button
                type="button"
                onClick={() => setBloodBankModalOpen(false)}
                aria-label="Close blood bank information"
                className="p-1 rounded-lg hover:bg-[#B91C1C] focus:outline-none focus:ring-2 focus:ring-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-sm text-[#1F2937]">
              <p className="leading-relaxed">
                Ahilyanagar district is served by <strong>50+ licensed blood banks</strong> and hospital blood storage units. Live unit availability is not listed in this sample portal.
              </p>

              <div className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/20 p-3.5 space-y-2 text-xs">
                <p className="font-bold text-[#DC2626] uppercase tracking-wider">
                  Emergency & Coordination Helplines
                </p>
                <div className="flex flex-col gap-1.5">
                  <a
                    href="tel:108"
                    className="inline-flex items-center gap-2 font-semibold text-[#1F2937] hover:text-[#DC2626]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                    <span>Emergency Ambulance & Trauma: 108</span>
                  </a>
                  <a
                    href="tel:1800114770"
                    className="inline-flex items-center gap-2 font-semibold text-[#1F2937] hover:text-[#DC2626]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                    <span>NOTTO Helpline: 1800-11-4770</span>
                  </a>
                </div>
              </div>

              <p className="text-xs text-[#6B7280] leading-relaxed">
                Please verify current blood group stock and component availability directly with the <strong>District Civil Hospital, Ahilyanagar</strong> or your treating hospital blood bank before visiting.
              </p>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setBloodBankModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                >
                  Got it
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
