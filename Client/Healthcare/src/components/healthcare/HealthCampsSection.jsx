import { AlertCircle, CalendarDays, HeartHandshake, Tent } from 'lucide-react';
import { campsData } from '../../data/healthcare';

const CAMP_ICONS = [Tent, HeartHandshake, CalendarDays];

/**
 * Upcoming Free Civic Health Camps section (3 poster cards on desktop).
 */
export default function HealthCampsSection() {
  return (
    <section
      id="camps"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">
          Upcoming Free Civic Health Camps
        </h2>
        <div className="mt-2 h-1 w-16 rounded-full bg-[#DC2626]" />
        <p className="mt-3 text-sm text-[#6B7280] max-w-2xl">
          Community screening drives, surgical camps, and state health scheme outreach across Ahilyanagar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {campsData.map((camp, idx) => {
          const Icon = CAMP_ICONS[idx % CAMP_ICONS.length];
          return (
            <article
              key={camp.id}
              className="rounded-2xl bg-white border border-[#E5E7EB] shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Red Date/Status Ribbon */}
                <div className="bg-[#DC2626] px-4 py-2.5 text-white flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide">
                    {camp.ribbon}
                  </span>
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                </div>

                <div className="p-5 space-y-2.5">
                  <h3 className="text-base font-bold text-[#1F2937] leading-snug">
                    {camp.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#DC2626]">
                    {camp.organizer}
                  </p>
                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    {camp.description}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3 bg-[#FEF2F2] border-t border-[#E5E7EB] flex items-center gap-2 text-[11px] font-semibold text-[#1F2937]">
                <AlertCircle className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
                <span>{camp.note}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
