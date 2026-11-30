import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import EducationHero from "../components/EducationHero";
import EducationSearchBar from "../components/EducationSearchBar";
import EducationFilter from "../components/EducationFilter";
import EducationCategoryGrid from "../components/EducationCategoryGrid";
import InstitutionCard from "../components/InstitutionCard";
import GovernmentPolytechnicFeatured from "../components/GovernmentPolytechnicFeatured";
import ExploreCoursesSection from "../components/ExploreCoursesSection";
import EducationMap from "../components/EducationMap";
import EducationAdvertisementSection from "../components/EducationAdvertisementSection";
import StudentReviewSection from "../components/StudentReviewSection";
import { INITIAL_INSTITUTIONS, INITIAL_REVIEWS } from "../data/educationDirectory";

export default function EducationHomePage() {
  const navigate = useNavigate();
  const [institutions] = useState(INITIAL_INSTITUTIONS);
  const [advertisements, setAdvertisements] = useState([]);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All Institutions");
  const [sortBy, setSortBy] = useState("name-asc");

  const filteredInstitutions = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = institutions.filter((inst) => {
      const matchesType =
        selectedType === "All Institutions" ||
        inst.institutionType === selectedType ||
        inst.category === selectedType;
      const coursesText = Array.isArray(inst.courses) ? inst.courses.join(" ").toLowerCase() : "";
      const matchesQuery =
        !q ||
        inst.institutionName.toLowerCase().includes(q) ||
        inst.category.toLowerCase().includes(q) ||
        (inst.locality && inst.locality.toLowerCase().includes(q)) ||
        inst.address.toLowerCase().includes(q) ||
        coursesText.includes(q);
      return matchesType && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "name-desc") return b.institutionName.localeCompare(a.institutionName);
      if (sortBy === "rating-desc") return (b.rating || 0) - (a.rating || 0);
      if (sortBy === "recent") return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      return a.institutionName.localeCompare(b.institutionName);
    });
  }, [institutions, search, selectedType, sortBy]);

  const verifiedForAds = institutions.filter((i) => i.isVerifiedForAds);

  return (
    <main className="bg-white text-[#1F2937]">
      <EducationHero institutions={institutions} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <EducationSearchBar value={search} onChange={setSearch} />
        <EducationFilter
          selectedType={selectedType}
          onSelectType={setSelectedType}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {(search.trim() || selectedType !== "All Institutions") && (
          <div className="mt-6">
            <h2 className="text-lg font-bold text-[#1F2937] mb-3">
              Matching Institutions ({filteredInstitutions.length})
            </h2>
            {filteredInstitutions.length === 0 ? (
              <p className="text-sm text-[#6B7280] py-6">No matching institutions found.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredInstitutions.map((inst) => (
                  <InstitutionCard
                    key={inst._id}
                    institution={inst}
                    onViewDetails={(item) =>
                      navigate(`/education/institution/${item._id}`, { state: { institution: item } })
                    }
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      <EducationCategoryGrid onSelectCategory={(slug) => navigate(`/education/category/${slug}`)} />

      <GovernmentPolytechnicFeatured
        onExploreCourses={() => {
          document.getElementById("explore-courses")?.scrollIntoView({ behavior: "smooth" });
        }}
      />

      <ExploreCoursesSection />

      <EducationMap institutions={institutions} />

      <EducationAdvertisementSection
        advertisements={advertisements}
        verifiedInstitutions={verifiedForAds}
        onSubmitAd={(payload) =>
          setAdvertisements((prev) => [{ ...payload, _id: `ad-${Date.now()}` }, ...prev])
        }
      />

      <StudentReviewSection
        reviews={reviews}
        institutions={institutions}
        onSubmitReview={(rev) => setReviews((prev) => [rev, ...prev])}
      />
    </main>
  );
}