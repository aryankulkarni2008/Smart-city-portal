import React from "react";
import { Phone, MessageCircle, MapPin, HardHat, Ruler, IndianRupee } from "lucide-react";

export default function BuilderCard({ builder }) {
  const telHref = builder.contact.replace(/[^\d+]/g, "");
  const waDigits = builder.contact.replace(/[^\d]/g, "");

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col justify-between">
      <div>
        <div className="relative h-48 bg-[#FFF7F7]">
          <img
            src={builder.image}
            alt={builder.companyName}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <span className="absolute top-3 left-3 bg-[#DC2626] text-white text-[11px] font-bold px-3 py-1 rounded-md shadow">
            {builder.startingRate}
          </span>
        </div>

        <div className="p-5 space-y-2.5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
              {builder.serviceType}
            </p>
            <h3 className="text-base font-extrabold text-[#1F2937] mt-0.5">
              {builder.companyName}
            </h3>
          </div>

          <p className="text-xs text-[#1F2937] flex items-start gap-1.5">
            <HardHat className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
            <span>
              <span className="text-[#6B7280]">Founder / Lead Engineer: </span>
              <strong>{builder.founder}</strong>
            </span>
          </p>

          <p className="text-xs text-[#6B7280] leading-relaxed">
            <strong className="text-[#1F2937]">Capacity: </strong>
            {builder.capacity}
          </p>

          <p className="text-xs text-[#6B7280] flex items-start gap-1.5">
            <Ruler className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#1F2937]">Project Scale: </strong>
              {builder.projectScale}
            </span>
          </p>

          <p className="text-xs text-[#6B7280] flex items-start gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#1F2937]">{builder.landmark}: </strong>
              {builder.address}
            </span>
          </p>

          <div className="rounded-lg bg-[#FFF7F7] border border-[#FEE2E2] p-2.5 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-[#1F2937]">
              <IndianRupee className="w-3.5 h-3.5 text-[#DC2626]" />
              Starting Rate
            </span>
            <span className="font-extrabold text-[#DC2626]">{builder.startingRate}</span>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 grid grid-cols-2 gap-2.5">
        <a
          href={`tel:${telHref}`}
          className="prop-btn-primary inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-[#FFFFFF] text-xs font-semibold py-2.5 transition"
        >
          <Phone className="w-3.5 h-3.5" />
          Call {builder.contact}
        </a>
        <a
          href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
            `Hello ${builder.founder} (${builder.companyName}), I would like to discuss a construction project in Ahilyanagar.`
          )}`}
          target="_blank"
          rel="noreferrer"
          className="prop-btn-secondary inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#FEF2F2] text-[#DC2626] hover:text-[#B91C1C] border border-[#DC2626] text-xs font-semibold py-2.5 transition"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
