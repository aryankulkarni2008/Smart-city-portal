// src/modules/homeServices/components/ReviewCard.jsx
import React from "react";
import { Star } from "lucide-react";

export default function ReviewCard({ review }) {
  return (
    <article className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#FEF2F2] text-[#B91C1C]">
            {review.isDemo ? "Demo Review" : "Session Review"}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F2937]">
            <Star className="w-3.5 h-3.5 text-[#DC2626] fill-[#DC2626]" />
            {review.rating}/5
          </span>
        </div>
        <h3 className="font-bold text-sm text-[#1F2937]">{review.title}</h3>
        <p className="text-xs text-[#6B7280] mt-1">{review.comment}</p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E5E7EB] text-xs text-[#6B7280]">
        <div className="font-semibold text-[#1F2937]">{review.citizenName}</div>
        <div>{review.categoryName} • {review.providerName} • {review.date}</div>
      </div>
    </article>
  );
}