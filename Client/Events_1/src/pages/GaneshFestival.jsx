import React from "react";
import { GANESH_MANDALS, GANESH_SAMPLE_SCHEDULES } from "../data/ganeshData";
import { getMapsDirectionsUrl } from "../data/eventsData";
import BackToEventsButton from "../components/BackToEventsButton";
import { MapPin, Star, Plus } from "lucide-react";

const BANNER_IMG =
  "https://images.unsplash.com/photo-1567591414240-e9c1e59f3e06?auto=format&fit=crop&w=1200&q=80";

export default function GaneshFestival({ onOpenForm }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <BackToEventsButton />
      {/* Banner Header */}
      <div className="bg-[#FEF2F2] border border-[#FEE2E2] rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="inline-block bg-[#FEE2E2] text-[#DC2626] text-xs font-semibold px-3 py-1 rounded-full">
              Ganesh Festival • Sample &amp; Mandir Directory
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] mt-3">
              Ganesh Utsav in Ahilyanagar
            </h1>
            <p className="text-[#6B7280] mt-2 leading-relaxed">
              Discover famous Ganpati Mandals, traditional celebrations, aartis and community events across Ahilyanagar.
            </p>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onOpenForm("Ganesh Festival Mandal")}
              className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Add Your Ganpati Mandal</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[220px]">
          <img
            src={BANNER_IMG}
            alt="Ganesh Utsav in Ahilyanagar banner"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* A. Prominent Ganesh Mandals & Temples */}
      <section>
        <h2 className="text-2xl font-bold text-[#1F2937] mb-5">
          Prominent Ganesh Mandals &amp; Temples
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GANESH_MANDALS.map((mandal) => (
            <article
              key={mandal.id}
              className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <img
                  src={mandal.image}
                  alt={mandal.name}
                  className="h-44 w-full object-cover"
                />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-base text-[#1F2937]">{mandal.name}</h3>
                    {mandal.rating && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold bg-[#FEF2F2] text-[#DC2626] px-2.5 py-0.5 rounded-full shrink-0">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{mandal.rating}</span>
                      </span>
                    )}
                  </div>

                  {mandal.category && (
                    <p className="text-[11px] font-medium text-[#B91C1C] mt-1">{mandal.category}</p>
                  )}

                  <div className="flex items-start gap-1.5 text-xs text-[#6B7280] mt-2">
                    <MapPin className="w-3.5 h-3.5 text-[#DC2626] mt-0.5 shrink-0" />
                    <span>{mandal.address}</span>
                  </div>

                  <p className="text-xs text-[#1F2937] mt-2.5 leading-relaxed">
                    {mandal.information}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 border-t border-[#E5E7EB]">
                <a
                  href={getMapsDirectionsUrl(mandal.address, mandal.name)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] font-semibold text-xs py-2 px-3 rounded-lg transition-colors"
                >
                  Directions in Google Maps
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* B. Ganeshotsav Celebrations & Daily Schedule */}
      <section>
        <div className="mb-5">
          <h2 className="text-2xl font-bold text-[#1F2937]">
            Ganeshotsav Celebrations &amp; Daily Schedule
          </h2>
          <p className="text-xs text-[#6B7280] mt-1">
            Clearly labelled sample schedule items for demonstration purposes. Official timings are not assumed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GANESH_SAMPLE_SCHEDULES.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm flex flex-col"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.eventName}
                  className="h-36 w-full object-cover"
                />
              )}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#DC2626]">
                    <span>{item.date}</span>
                    <span>{item.time}</span>
                  </div>
                  <h3 className="font-bold text-[#1F2937] text-base mt-1">{item.eventName}</h3>
                  <p className="text-xs font-medium text-[#1F2937] mt-0.5">{item.mandal}</p>
                  <p className="text-xs text-[#6B7280] mt-1">{item.address}</p>
                  <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}