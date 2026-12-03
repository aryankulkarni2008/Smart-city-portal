import React from "react";
import { CalendarClock, CalendarDays, ClipboardCheck, Archive } from "lucide-react";

export default function Stats({ upcomingCount, monthCount, monthLabel, registeredCount, pastCount }) {
  const cards = [
    {
      label: "Upcoming Events",
      value: upcomingCount,
      icon: CalendarClock,
    },
    {
      label: `Events This Month (${monthLabel})`,
      value: monthCount,
      icon: CalendarDays,
    },
    {
      label: "Registered Events",
      value: registeredCount,
      icon: ClipboardCheck,
    },
    {
      label: "Past Archives",
      value: pastCount,
      icon: Archive,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const IconComponent = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between"
            >
              <div>
                <p className="text-3xl font-extrabold text-[#DC2626]">{card.value}</p>
                <p className="text-sm font-medium text-[#6B7280] mt-1">{card.label}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center shrink-0">
                <IconComponent className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}