import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import InstitutionCard from "../components/InstitutionCard";
import EducationSearchBar from "../components/EducationSearchBar";
import { EDUCATION_CATEGORIES, INITIAL_INSTITUTIONS } from "../data/educationDirectory";

export default function InstitutionListingPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const catObj = EDUCATION_CATEGORIES.find((c) => c.slug === category) || {
    name: category?.replace(/-/g, " ") || "Institutions",
    description: "Filtered education listings in Ahilyanagar.",
  };

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INITIAL_INSTITUTIONS.filter((inst) => {
      const slugMatch = inst.category.toLowerCase().replace(/\s+/g, "-") === category;
      const searchMatch =
        !q ||
        inst.institutionName.toLowerCase().includes(q) ||
        inst.address.toLowerCase().includes(q);
      return slugMatch && searchMatch;
    });
  }, [category, query]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white text-[#1F2937] space-y-6">
      <button
        type="button"
        onClick={() => navigate("/education")}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:underline cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Education &amp; Schools
      </button>

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">{catObj.name}</h1>
        <p className="text-sm text-[#6B7280] mt-1">{catObj.description}</p>
      </div>

      <div className="max-w-xl">
        <EducationSearchBar value={query} onChange={setQuery} />
      </div>

      {items.length === 0 ? (
        <div className="bg-[#FFF7F7] border border-[#FEE2E2] rounded-2xl p-8 text-center text-sm text-[#6B7280]">
          No institutions currently listed under {catObj.name}.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((inst) => (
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
    </main>
  );
}