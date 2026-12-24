import React from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  BookOpenCheck,
  Building2,
  Clock3,
  Computer,
  GraduationCap,
  Home,
  LibraryBig,
  Phone,
  School,
  Trophy,
} from "lucide-react";

const EDUCATION_CATEGORIES = [
  { label: "Schools & Junior Colleges", icon: School },
  { label: "Engineering & Polytechnic Institutes", icon: Building2 },
  { label: "Universities & Degree Colleges", icon: GraduationCap },
  { label: "Coaching & Tuition Classes", icon: BookOpenCheck },
  { label: "Libraries & Study Rooms (Abhyasikas)", icon: LibraryBig },
  { label: "Computer & Skill Training Institutes", icon: Computer },
  { label: "Sports Academies", icon: Trophy },
  { label: "Student Hostels & PGs", icon: Home },
];

const QUICK_LINKS = [
  { label: "All Institutes", to: "/#edu-categories-heading" },
  { label: "Top Coaching Centers", to: "/category/coaching-classes" },
  { label: "24×7 Study Rooms", to: "/category/study-rooms" },
  { label: "Student Accommodation", to: "/category/student-accommodation" },
  { label: "Contact & Feedback", to: "/#edu-reviews-heading" },
];

export default function EducationFooter() {
  return (
    <footer className="mt-10 w-full border-t border-[#E5E7EB]">
      <div className="bg-[#DC2626] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="rounded-xl bg-white/15 p-2.5">
              <GraduationCap className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-bold">
                Empowering Learning Across Ahilyanagar — Explore Schools, Colleges &amp; Skill Centers
              </h2>
            </div>
          </div>
          <a
            href="tel:+919822099100"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-[#B91C1C] font-extrabold shadow-sm hover:bg-[#FEF2F2] transition-colors shrink-0"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Education Support: +91 98220 99100
          </a>
        </div>
      </div>

      <div className="bg-[#1F2937] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <section>
              <h2 className="text-lg font-bold">Ahilyanagar Smart City</h2>
              <p className="mt-1 text-sm font-semibold italic text-white/80">
                Education &amp; Skill Development Module
              </p>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Comprehensive local directory for schools, junior colleges, engineering and polytechnic institutes, universities, coaching classes, libraries, study rooms, computer training centers, sports academies, and student accommodations across Savedi, Tarakpur, Kedgaon, Station Road, Maliwada, and MIDC.
              </p>
            </section>

            <section>
              <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                Education Categories
              </h3>
              <ul className="mt-4 space-y-3">
                {EDUCATION_CATEGORIES.map(({ label, icon: Icon }) => (
                  <li key={label} className="flex items-start gap-2 text-sm text-white/75">
                    <Icon className="w-4 h-4 mt-0.5 shrink-0 text-[#FCA5A5]" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </section>

            <nav aria-label="Education footer links">
              <h3 className="text-sm font-bold uppercase tracking-wide text-white">Quick Links</h3>
              <ul className="mt-4 space-y-3">
                {QUICK_LINKS.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      <BookOpen className="w-4 h-4 shrink-0 text-[#FCA5A5]" aria-hidden="true" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <section>
              <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                Directory Support Hours
              </h3>
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-white/85">
                <Clock3 className="w-4 h-4 text-[#FCA5A5]" aria-hidden="true" />
                Monday – Saturday: 9:00 AM – 7:00 PM
              </p>
              <a
                href="tel:+919822099100"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#FCA5A5]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call Education Support
              </a>
            </section>
          </div>

          <div className="mt-8 border-t border-white/15 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/60">
            <span>© 2026 Ahilyanagar Smart City Portal. All rights reserved.</span>
            <span>Helping students and parents discover trusted educational resources across Ahilyanagar.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
