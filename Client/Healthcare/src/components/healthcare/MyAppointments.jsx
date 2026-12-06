import { CalendarCheck2, Clock, Receipt, Stethoscope } from 'lucide-react';

/**
 * Displays confirmed Sunday specialist appointments from React state / localStorage.
 */
export default function MyAppointments({ appointments }) {
  return (
    <section
      id="my-appointments"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center">
              <CalendarCheck2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#1F2937]">
                Your Appointments
              </h2>
              <p className="text-xs text-[#6B7280]">
                Confirmed Sunday specialist consultations stored locally in this browser
              </p>
            </div>
          </div>
          {appointments.length > 0 && (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FEF2F2] text-[#DC2626]">
              {appointments.length} Confirmed
            </span>
          )}
        </div>

        {appointments.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#6B7280]">
            No appointments yet. Book your Sunday consultation above.
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {appointments.map((appt) => (
              <div
                key={appt.id}
                className="rounded-xl border border-[#E5E7EB] bg-[#FEF2F2]/40 p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#1F2937]">{appt.patientName}</p>
                    <p className="text-xs text-[#6B7280] flex items-center gap-1 mt-0.5">
                      <Stethoscope className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                      <span>{appt.doctor}</span>
                    </p>
                  </div>
                  <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-green-50 text-green-700 border border-green-200">
                    Confirmed
                  </span>
                </div>

                <div className="text-xs text-[#1F2937] space-y-1 pt-1 border-t border-[#E5E7EB]">
                  <p className="flex items-center gap-1.5">
                    <CalendarCheck2 className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                    <span>{appt.sundayDate}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                    <span className="font-semibold text-[#DC2626]">{appt.slotLabel}</span>
                  </p>
                  <p className="flex items-center justify-between pt-1">
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6B7280]">
                      <Receipt className="w-3.5 h-3.5 text-[#DC2626]" aria-hidden="true" />
                      {appt.receiptId}
                    </span>
                    <span className="font-extrabold text-[#1F2937]">₹{appt.amount}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
