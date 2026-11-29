import React from "react";
import { Siren, ShieldAlert } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="bg-[#FEF2F2] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E7EB] text-xs font-semibold text-[#B91C1C]">
            <ShieldAlert className="w-3.5 h-3.5" />
            Municipal Emergency Desk
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1F2937] tracking-tight">
            Emergency Response System
          </h1>
          <p className="text-sm sm:text-base text-[#6B7280] max-w-2xl">
            Emergency Services, Unified Responder Dispatch and Critical Assistance in Ahilyanagar.
          </p>
        </div>

        <div className="lg:col-span-5 bg-[#DC2626] text-white rounded-2xl p-6 shadow-md">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-white/15 shrink-0">
              <Siren className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-wide">NEED IMMEDIATE HELP?</h2>
              <p className="text-sm text-red-50 mt-1">
                Quickly trigger high-priority emergency services in Ahilyanagar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}