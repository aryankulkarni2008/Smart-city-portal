import React from "react";
import { Star } from "lucide-react";

export default function ReviewCard({ review }) {
  return (
    <article className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs space-y-2 text-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="font-bold text-[#1F2937]">{review.studentName}</span>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DC2626]">
          <Star className="w-3.5 h-3.5 fill-[#DC2626]" />
          {review.rating}/5
        </span>
      </div>
      <div className="text-xs font-medium text-[#6B7280]">
        {review.institutionName} • {review.date}
      </div>
      <h3 className="font-bold text-sm text-[#1F2937]">{review.title}</h3>
      <p className="text-xs text-[#6B7280]">{review.description}</p>
    </article>
  );
}