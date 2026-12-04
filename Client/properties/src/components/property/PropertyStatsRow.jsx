import React from "react";
import { Building2, BadgeCheck, ShieldCheck, KeyRound } from "lucide-react";

export default function PropertyStatsRow({ properties, agents }) {
  const totalProperties = properties.length;
  const verifiedProperties = properties.filter(
    (p) => p.contact && p.contact !== "Not provided" && p.priceAmount !== null
  ).length;
  const registeredAgents = agents.length;
  const availableRentals = properties.filter(
    (p) => p.listingType === "Rent" || p.listingType === "PG / Hostel" || p.leaseLabel === "Lease"
  ).length;

  const stats = [
    { label: "Total Properties", value: totalProperties, icon: Building2 },
    { label: "Verified Properties", value: verifiedProperties, icon: BadgeCheck },
    { label: "Registered Agents", value: registeredAgents, icon: ShieldCheck },
    { label: "Available Rental Properties", value: availableRentals, icon: KeyRound },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
      {stats.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="bg-white rounded-xl border border-[#E5E7EB] p-4 shadow-sm hover:shadow-md transition flex items-center justify-between"
        >
          <div>
            <p className="text-xs font-medium text-[#6B7280]">{label}</p>
            <p className="text-2xl font-extrabold text-[#1F2937] mt-1">{value}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#FEF2F2] border border-[#FEE2E2] flex items-center justify-center text-[#DC2626] shrink-0">
            <Icon className="w-5 h-5" />
          </div>
        </div>
      ))}
    </div>
  );
}
