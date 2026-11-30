import React, { useState } from "react";

export default function ReviewForm({ institutions = [], onSubmitReview }) {
  const [studentName, setStudentName] = useState("");
  const [institutionId, setInstitutionId] = useState(institutions[0]?._id || "");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setStatusMsg("");

    if (!studentName.trim() || !institutionId || !title.trim() || !description.trim()) {
      setError("Please complete all required review fields.");
      return;
    }

    const inst = institutions.find((i) => i._id === institutionId);
    onSubmitReview({
      _id: `rev-${Date.now()}`,
      studentName: studentName.trim(),
      institutionId,
      institutionName: inst?.institutionName || "",
      rating: Number(rating),
      title: title.trim(),
      description: description.trim(),
      date: new Date().toISOString().slice(0, 10),
      moderationStatus: "Pending",
    });
    setStudentName("");
    setTitle("");
    setDescription("");
    setStatusMsg(
      "Client-side session preview only: added in browser state with Pending moderation (not saved to a database yet)."
    );
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4 text-sm">
      <h3 className="text-base font-bold text-[#1F2937]">Submit a Review</h3>
      {error && <div role="alert" className="p-3 rounded-xl bg-[#FEF2F2] text-[#B91C1C] border border-[#DC2626]/30 text-xs">{error}</div>}
      {statusMsg && <div role="status" className="p-3 rounded-xl bg-[#FFF7F7] text-[#1F2937] border border-[#FEE2E2] text-xs">{statusMsg}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div>
          <label className="block font-medium mb-1">Student Name *</label>
          <input value={studentName} onChange={(e) => setStudentName(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
        </div>
        <div>
          <label className="block font-medium mb-1">Institution Name *</label>
          <select value={institutionId} onChange={(e) => setInstitutionId(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white">
            {institutions.map((inst) => (
              <option key={inst._id} value={inst._id}>{inst.institutionName}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-medium mb-1">Rating (1–5 Stars) *</label>
          <select value={rating} onChange={(e) => setRating(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white">
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>{n} Stars</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block font-medium mb-1">Review Title *</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
      </div>

      <div>
        <label className="block font-medium mb-1">Review Description *</label>
        <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
      </div>

      <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold cursor-pointer">
        Submit Review
      </button>
    </form>
  );
}