import React from "react";
import { MapPin, Phone, Clock, Award } from "lucide-react";

export default function CourseCard({ course }) {
  return (
    <article className="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-xs flex flex-col justify-between text-sm">
      <div className="space-y-2">
        <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FEF2F2] text-[#B91C1C]">
          {course.type}
        </span>
        <h3 className="font-bold text-base text-[#1F2937]">{course.name}</h3>
        <p className="text-xs font-semibold text-[#1F2937]">{course.institution}</p>
        <p className="text-xs text-[#6B7280] flex items-start gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
          <span>{course.address || "Information not available"}</span>
        </p>
        <p className="text-xs text-[#6B7280] flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-[#DC2626]" />
          <span>Duration: {course.duration || "Information not available"}</span>
        </p>
        <p className="text-xs text-[#6B7280] flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5 text-[#DC2626]" />
          <span>Eligibility: {course.eligibility || "Information not available"}</span>
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E5E7EB] text-xs">
        {course.phone ? (
          <a
            href={`tel:${course.phone}`}
            className="inline-flex items-center gap-1.5 font-bold text-[#DC2626] hover:underline"
          >
            <Phone className="w-3.5 h-3.5" />
            {course.phone}
          </a>
        ) : (
          <span className="text-[#6B7280]">Contact: Information not available</span>
        )}
      </div>
    </article>
  );
}