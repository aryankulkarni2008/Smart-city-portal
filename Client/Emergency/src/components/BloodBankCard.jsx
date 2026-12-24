import React, { useState } from "react";
import {
  Clock,
  Droplets,
  Eye,
  HeartHandshake,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { getGoogleMapsSearchUrl } from "../data/emergencyDirectory";

export default function BloodBankCard({ bank, onViewDetails, onApplyForBlood }) {
  const [imgError, setImgError] = useState(false);
  const mapsUrl = getGoogleMapsSearchUrl(`${bank.name} ${bank.address}`);

  return (
    <article className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-xs hover:border-[#DC2626]/60 hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        {/* Blood Bank Header Visual + Logo Badge */}
        <div className="relative h-36 w-full bg-[#FEF2F2] overflow-hidden border-b border-[#E5E7EB]">
          {!imgError && bank.image ? (
            <img
              src={bank.image}
              alt={bank.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FEF2F2] to-white text-[#DC2626]">
              <Droplets className="w-10 h-10" aria-hidden="true" />
            </div>
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
          />

          {/* Monogram + Droplet Logo */}
          <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#DC2626]/30 shadow-sm flex items-center justify-center text-[#DC2626] font-extrabold text-xs">
              <Droplets className="w-4 h-4 mr-0.5 shrink-0" aria-hidden="true" />
              <span>{bank.logoInitials}</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#1F2937] text-[11px] font-semibold shadow-xs">
              Blood Bank
            </span>
          </div>

          {bank.rating && (
            <span className="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/95 text-[#B91C1C] shadow-xs">
              ★ {bank.rating}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="p-5 space-y-3">
          <div>
            <h3 className="font-bold text-base text-[#1F2937] leading-snug">{bank.name}</h3>
            <p className="text-xs text-[#6B7280] mt-1.5 leading-relaxed">
              {bank.shortDescription}
            </p>
          </div>

          <div className="space-y-2 text-xs text-[#1F2937]">
            <p className="flex items-start gap-2 text-[#6B7280]">
              <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{bank.address}</span>
            </p>

            <p className="flex items-center gap-2 font-medium">
              <Phone className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
              <span>{bank.displayPhone}</span>
            </p>

            <p className="flex items-center gap-2 text-[#6B7280]">
              <Mail className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
              <span className="truncate">
                {bank.email}
                {bank.isDemoEmail ? " (Demo)" : ""}
              </span>
            </p>

            <p className="flex items-center gap-2 font-medium">
              <Clock className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
              <span>{bank.operatingHours}</span>
            </p>
          </div>

          {/* Available Blood Groups or Explicit Confirmation Notice */}
          <div className="rounded-xl bg-[#FEF2F2]/70 border border-[#E5E7EB] p-3">
            {bank.hasInventoryData && bank.availableBloodGroups.length > 0 ? (
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#DC2626]">
                    Available Blood Groups
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-[#B91C1C] border border-[#DC2626]/25">
                    Demo Inventory
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {bank.availableBloodGroups.map((bg) => (
                    <span
                      key={bg}
                      className="px-2 py-0.5 rounded-md bg-white border border-[#DC2626]/30 text-[#B91C1C] text-[11px] font-bold"
                    >
                      {bg}
                    </span>
                  ))}
                </div>
                <p className="text-[10px] text-[#6B7280] mt-1.5">
                  Illustrative demo groups only; confirm live stock with the blood bank.
                </p>
              </div>
            ) : (
              <p className="text-[11px] font-medium text-[#6B7280]">
                <strong className="text-[#1F2937]">Stock Status:</strong> Availability will be confirmed by the selected blood bank.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons: Directions (Left), View Details (Middle), Apply for Blood (Right) */}
      <div className="px-5 pb-5 pt-3 border-t border-[#E5E7EB]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#FFFFFF" }}
            className="blood-btn-primary inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white hover:text-white focus:text-white active:text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Directions</span>
          </a>

          <button
            type="button"
            onClick={() => onViewDetails(bank)}
            className="blood-btn-secondary inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white text-[#DC2626] border border-[#DC2626] hover:bg-[#FEF2F2] hover:text-[#B91C1C] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>View Details</span>
          </button>

          <button
            type="button"
            onClick={() => onApplyForBlood(bank)}
            style={{ color: "#FFFFFF" }}
            className="blood-btn-primary inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white hover:text-white focus:text-white active:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <HeartHandshake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Apply for Blood</span>
          </button>
        </div>
      </div>
    </article>
  );
}
