import React from 'react';
import { FileText, XCircle } from 'lucide-react';

export default function MyBookingsPasses({ bookings, onViewPass, onCancelBooking }) {
  const handleCancel = (booking) => {
    if (window.confirm(`Cancel reservation ${booking.bookingId} at ${booking.hotel}?`)) {
      onCancelBooking(booking.bookingId);
    }
  };

  return (
    <section id="my-bookings" className="bg-surface-veryLight px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-text-heading sm:text-3xl">
            My Bookings &amp; Passes
          </h2>
          <p className="mt-1 text-sm text-text-muted">
            View, print, or manage your table reservations stored on this device.
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-surface-white p-10 text-center shadow-sm">
            <p className="text-sm font-semibold text-text-heading">No bookings yet.</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-line bg-surface-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-line text-left text-xs">
                <thead className="bg-surface-soft text-[11px] font-bold uppercase tracking-wider text-text-heading">
                  <tr>
                    <th className="px-4 py-3.5">Booking ID</th>
                    <th className="px-4 py-3.5">Hotel Name</th>
                    <th className="px-4 py-3.5">Table Number</th>
                    <th className="px-4 py-3.5">Floor</th>
                    <th className="px-4 py-3.5">Location</th>
                    <th className="px-4 py-3.5">Date</th>
                    <th className="px-4 py-3.5">Time Slot</th>
                    <th className="px-4 py-3.5">Guests</th>
                    <th className="px-4 py-3.5">Seating Type</th>
                    <th className="px-4 py-3.5">Amount Paid</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line bg-surface-white">
                  {bookings.map((b) => {
                    const isConfirmed = b.status === 'Confirmed';
                    return (
                      <tr key={b.bookingId} className="hover:bg-surface-veryLight">
                        <td className="whitespace-nowrap px-4 py-3 font-mono font-bold text-brand-primary">
                          {b.bookingId}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-semibold text-text-heading">
                          {b.hotel}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-bold text-text-heading">
                          {b.tableNo}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-text-muted">{b.floor}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-text-muted">{b.location}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-text-heading">{b.date}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-text-heading">{b.slot}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-text-heading">{b.guests}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-text-muted">{b.seating}</td>
                        <td className="whitespace-nowrap px-4 py-3 font-bold text-brand-primary">
                          ₹{b.amount}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              isConfirmed
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-surface-pale text-brand-dark'
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onViewPass(b)}
                              className="inline-flex items-center gap-1 rounded-lg bg-brand-primary px-2.5 py-1.5 text-[11px] font-semibold text-surface-white hover:bg-brand-dark"
                            >
                              <FileText className="h-3 w-3" aria-hidden="true" />
                              View Pass
                            </button>
                            {isConfirmed && (
                              <button
                                type="button"
                                onClick={() => handleCancel(b)}
                                className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface-white px-2.5 py-1.5 text-[11px] font-semibold text-brand-primary hover:border-brand-primary hover:bg-surface-soft"
                              >
                                <XCircle className="h-3 w-3" aria-hidden="true" />
                                Cancel
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
