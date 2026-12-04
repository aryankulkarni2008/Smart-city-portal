import React from "react";
import { Phone, MessageCircle, Eye, ShieldCheck, MapPin } from "lucide-react";

export default function AgentCard({ agent, onViewDetails }) {
  const telHref = agent.contact.replace(/[^\d+]/g, "");
  const waDigits = agent.contact.replace(/[^\d]/g, "");

  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm hover:shadow-md transition p-5 flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-[#1F2937]">{agent.agencyName}</h3>
            <p className="text-xs font-medium text-[#6B7280]">Agent: {agent.agentName}</p>
          </div>
          <span className="inline-flex items-center gap-1 bg-[#FEF2F2] text-[#DC2626] border border-[#FEE2E2] text-[11px] font-bold px-2.5 py-1 rounded-md shrink-0">
            <ShieldCheck className="w-3.5 h-3.5" />
            {agent.mahareraNo}
          </span>
        </div>

        <p className="text-xs text-[#1F2937]">
          <span className="font-semibold text-[#6B7280]">Specialization: </span>
          {agent.specialization}
        </p>

        <p className="text-xs text-[#6B7280] flex items-start gap-1">
          <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
          <span>{agent.officeAddress}</span>
        </p>

        <p className="text-xs text-[#6B7280]">
          <span className="font-semibold text-[#1F2937]">Landmark:</span> {agent.landmark}
        </p>

        <div className="rounded-lg bg-[#FFF7F7] border border-[#FEE2E2] p-2.5 text-xs text-[#1F2937]">
          <span className="font-semibold text-[#DC2626]">Brokerage: </span>
          {agent.brokerage}
        </div>

        <p className="text-xs font-semibold text-[#1F2937]">
          Contact: <span className="font-normal text-[#6B7280]">{agent.contact}</span>
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E5E7EB] grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => onViewDetails(agent)}
          className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold py-2 transition"
        >
          <Eye className="w-3.5 h-3.5" />
          Details
        </button>
        <a
          href={`tel:${telHref}`}
          className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] text-xs font-semibold py-2 border border-[#FEE2E2] transition"
        >
          <Phone className="w-3.5 h-3.5" />
          Call
        </a>
        <a
          href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
            `Hello ${agent.agentName} (${agent.agencyName}, MahaRERA: ${agent.mahareraNo}), I would like property assistance in Ahilyanagar.`
          )}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-1 rounded-lg bg-white hover:bg-[#FFF7F7] text-[#1F2937] text-xs font-semibold py-2 border border-[#E5E7EB] transition"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#DC2626]" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}