import React from 'react';
import {
  Building2,
  Hash,
  Layers,
  Armchair,
  Users,
  Calendar,
  Clock,
  CheckCircle2,
  Ticket,
  MapPin,
  ArrowDown,
} from 'lucide-react';

export default function TableStatusCards({ latestBooking }) {
  return (
    <section id="table-status" className="bg-surface-veryLight px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-text-heading sm:text-3xl">
              Table Info
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Live status of your most recent dining table reservation.
            </p>
          </div>
          {latestBooking && (
            <a
              href="#my-bookings"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary hover:underline"
            >
              View all in My Bookings
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {!latestBooking ? (
          <div className="rounded-2xl border border-dashed border-line bg-surface-white p-8 text-center shadow-sm">
            <p className="text-sm font-semibold text-text-heading">
              No active table booking yet — reserve a table above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { label: 'Hotel Name', value: latestBooking.hotel, Icon: Building2 },
              { label: 'Table Number', value: latestBooking.tableNo, Icon: Hash, highlight: true },
              { label: 'Floor', value: latestBooking.floor, Icon: Layers },
              { label: 'Seating Type', value: latestBooking.seating, Icon: Armchair },
              { label: 'Guests', value: `${latestBooking.guests} Guests`, Icon: Users },
              { label: 'Date', value: latestBooking.date, Icon: Calendar },
              { label: 'Time Slot', value: latestBooking.slot, Icon: Clock },
              {
                label: 'Booking Status',
                value: latestBooking.status,
                Icon: CheckCircle2,
                badge: true,
              },
              { label: 'Booking ID', value: latestBooking.bookingId, Icon: Ticket },
              { label: 'Location', value: latestBooking.location, Icon: MapPin },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-line bg-surface-white p-4 shadow-sm transition-all hover:border-brand-primary"
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-text-muted">
                    <Icon className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                  <div className="mt-2">
                    {item.badge ? (
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          item.value === 'Confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-surface-pale text-brand-dark'
                        }`}
                      >
                        {item.value}
                      </span>
                    ) : (
                      <p
                        className={`text-sm font-bold ${
                          item.highlight ? 'text-brand-primary' : 'text-text-heading'
                        }`}
                      >
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
