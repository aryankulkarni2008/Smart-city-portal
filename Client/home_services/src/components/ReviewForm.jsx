// src/modules/homeServices/components/ReviewForm.jsx
import React, { useState } from "react";

export default function ReviewForm({ categories, providers, onAddReview }) {
  const [citizenName, setCitizenName] = useState("");
  const [categoryName, setCategoryName] = useState(categories[0]?.name || "Plumber");
  const matchingProviders = providers.filter((p) => p.categoryName === categoryName);
  const [providerName, setProviderName] = useState(matchingProviders[0]?.businessName || "");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setStatusMsg("");
    if (!citizenName.trim() || !title.trim() || !comment.trim()) {
      setError("Please fill in your name, review title, and review description.");
      return;
    }
    const created = {
      id: `session-rev-${Date.now()}`,
      citizenName: citizenName.trim(),
      categoryName,
      providerName: providerName || matchingProviders[0]?.businessName || "Demo Provider",
      rating: Number(rating),
      date: new Date().toISOString().slice(0, 10),
      title: title.trim(),
      comment: comment.trim(),
      isDemo: false,
    };
    if (onAddReview) onAddReview(created);
    setCitizenName("");
    setTitle("");
    setComment("");
    setStatusMsg("Added to current browser session list (not permanently saved until backend API is connected).");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4 text-sm">
      <h3 className="text-base font-bold text-[#1F2937]">Write a Review</h3>
      {error && <div role="alert" className="p-3 rounded-xl bg-[#FEF2F2] text-[#B91C1C] border border-[#DC2626]/30 text-xs">{error}</div>}
      {statusMsg && <div role="status" className="p-3 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 text-xs">{statusMsg}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div>
          <label className="block font-medium mb-1">Citizen Name *</label>
          <input value={citizenName} onChange={(e) => setCitizenName(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
        </div>
        <div>
          <label className="block font-medium mb-1">Service Category</label>
          <select
            value={categoryName}
            onChange={(e) => {
              const nextCat = e.target.value;
              setCategoryName(nextCat);
              const firstProv = providers.find((p) => p.categoryName === nextCat);
              setProviderName(firstProv?.businessName || "");
            }}
            className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white"
          >
            {categories.map((c) => (
              <option key={c.slug} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-medium mb-1">Service Provider</label>
          <select
            value={providerName || matchingProviders[0]?.businessName || ""}
            onChange={(e) => setProviderName(e.target.value)}
            className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 bg-white"
          >
            {matchingProviders.map((p) => (
              <option key={p.id} value={p.businessName}>{p.businessName}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-medium mb-1">Star Rating (1–5)</label>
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
        <textarea rows={2} value={comment} onChange={(e) => setComment(e.target.value)} className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2" />
      </div>

      <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold cursor-pointer">
        Submit Review
      </button>
    </form>
  );
}