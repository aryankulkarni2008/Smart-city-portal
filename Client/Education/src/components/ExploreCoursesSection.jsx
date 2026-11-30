import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import CourseCard from "./CourseCard";
import { COURSE_CATALOG } from "../data/educationDirectory";

const COURSE_TYPES = [
  "All Courses",
  "School Education",
  "Degree Courses",
  "Engineering and Technical Courses",
  "Professional and Other Courses",
];

export default function ExploreCoursesSection({ courses = COURSE_CATALOG }) {
  const [selectedType, setSelectedType] = useState("All Courses");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((c) => {
      const matchType = selectedType === "All Courses" || c.type === selectedType;
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.institution.toLowerCase().includes(q) ||
        (c.address && c.address.toLowerCase().includes(q));
      return matchType && matchQuery;
    });
  }, [courses, selectedType, search]);

  return (
    <section id="explore-courses" aria-labelledby="explore-courses-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6">
        <h2 id="explore-courses-heading" className="text-2xl font-bold text-[#1F2937]">
          Explore Programs &amp; Courses
        </h2>
        <p className="text-sm text-[#6B7280] mt-1">
          Discover educational programs and courses offered by institutions across Ahilyanagar.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter courses by name or institution..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#1F2937]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {COURSE_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                selectedType === type
                  ? "bg-[#DC2626] text-white border-[#DC2626]"
                  : "bg-white text-[#1F2937] border-[#E5E7EB] hover:bg-[#FEF2F2]"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-[#6B7280] py-8 text-center">No matching courses found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </section>
  );
}