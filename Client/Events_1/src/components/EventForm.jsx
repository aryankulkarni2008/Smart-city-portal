import React, { useState, useEffect, useRef } from "react";
import { Upload, X } from "lucide-react";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export default function EventForm({ category, onClose, onSubmit }) {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    category: category || "Public Meetings",
    organizer: "",
    contactNumber: "",
    email: "",
    date: "",
    startTime: "10:00",
    endTime: "13:00",
    venue: "",
    address: "",
    description: "",
    imageFile: null,
    imagePreview: "",
    imageFileName: "",
    declared: false,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      category: category || "Public Meetings",
    }));
  }, [category]);

  useEffect(() => {
    return () => {
      if (formData.imagePreview && formData.imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(formData.imagePreview);
      }
    };
  }, [formData.imagePreview]);

  const handleOpenFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        image: "Please select a valid image file (JPG, PNG, or WebP).",
      }));
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        image: "Image file size must be 5 MB or smaller.",
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, image: null }));

    if (formData.imagePreview && formData.imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(formData.imagePreview);
    }

    const previewUrl = URL.createObjectURL(file);
    setFormData((prev) => ({
      ...prev,
      imageFile: file,
      imagePreview: previewUrl,
      imageFileName: file.name,
    }));
  };

  const handleRemoveImage = () => {
    if (formData.imagePreview && formData.imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(formData.imagePreview);
    }
    setFormData((prev) => ({
      ...prev,
      imageFile: null,
      imagePreview: "",
      imageFileName: "",
    }));
    setErrors((prev) => ({ ...prev, image: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!formData.title.trim()) {
      nextErrors.title = "Name / Event Title is required.";
    }
    if (!formData.organizer.trim()) {
      nextErrors.organizer = "Organizer / Mandal / Owner name is required.";
    }
    const cleanPhone = formData.contactNumber.replace(/[\s\-+]/g, "");
    if (!/^(91)?[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.contactNumber = "Enter a valid 10-digit Indian contact number.";
    }
    if (!formData.date) {
      nextErrors.date = "Date is required.";
    }
    if (!formData.venue.trim()) {
      nextErrors.venue = "Venue / Locality is required.";
    }
    if (!formData.address.trim()) {
      nextErrors.address = "Complete address is required.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl max-w-xl w-full p-6 shadow-xl my-8">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3 mb-4">
          <h3 className="text-lg font-bold text-[#1F2937]">
            Register / Add — {formData.category}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-[#6B7280] hover:text-[#DC2626] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-sm" noValidate>
          <div>
            <label className="block font-medium text-[#1F2937] mb-1">
              Name / Event Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter event, mandal, mart, or meeting title"
              className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
            />
            {errors.title && (
              <p className="text-[#DC2626] text-xs mt-1">{errors.title}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#1F2937] mb-1">
                Organizer / Mandal / Owner *
              </label>
              <input
                type="text"
                value={formData.organizer}
                onChange={(e) =>
                  setFormData({ ...formData, organizer: e.target.value })
                }
                placeholder="Full name or organization"
                className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
              />
              {errors.organizer && (
                <p className="text-[#DC2626] text-xs mt-1">{errors.organizer}</p>
              )}
            </div>

            <div>
              <label className="block font-medium text-[#1F2937] mb-1">
                Contact Number *
              </label>
              <input
                type="text"
                value={formData.contactNumber}
                onChange={(e) =>
                  setFormData({ ...formData, contactNumber: e.target.value })
                }
                placeholder="10-digit mobile number"
                className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
              />
              {errors.contactNumber && (
                <p className="text-[#DC2626] text-xs mt-1">
                  {errors.contactNumber}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-medium text-[#1F2937] mb-1">
                Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
              />
              {errors.date && (
                <p className="text-[#DC2626] text-xs mt-1">{errors.date}</p>
              )}
            </div>

            <div>
              <label className="block font-medium text-[#1F2937] mb-1">
                Start Time
              </label>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) =>
                  setFormData({ ...formData, startTime: e.target.value })
                }
                className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
              />
            </div>

            <div>
              <label className="block font-medium text-[#1F2937] mb-1">
                End Time
              </label>
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) =>
                  setFormData({ ...formData, endTime: e.target.value })
                }
                className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#1F2937] mb-1">
                Venue / Locality *
              </label>
              <input
                type="text"
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                placeholder="e.g., Savedi, Maliwada, Delhi Gate"
                className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
              />
              {errors.venue && (
                <p className="text-[#DC2626] text-xs mt-1">{errors.venue}</p>
              )}
            </div>

            <div>
              <label className="block font-medium text-[#1F2937] mb-1">
                Full Address *
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                placeholder="Street, area, Ahilyanagar, Maharashtra"
                className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
              />
              {errors.address && (
                <p className="text-[#DC2626] text-xs mt-1">{errors.address}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block font-medium text-[#1F2937] mb-1">
              Description &amp; Program / Schedule Details
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Add schedule, highlights, eligibility, or special notes..."
              className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 text-[#1F2937] focus:outline-none focus:border-[#DC2626]"
            />
          </div>

          <div>
            <label className="block font-medium text-[#1F2937] mb-1.5">
              Upload Image / Poster (Optional)
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleOpenFilePicker}
                className="inline-flex items-center gap-2 bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] border border-[#FEE2E2] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Upload Image</span>
              </button>

              {formData.imageFileName ? (
                <span className="text-xs text-[#6B7280] truncate max-w-[240px]">
                  {formData.imageFileName}
                </span>
              ) : (
                <span className="text-xs text-[#6B7280]">
                  JPG, PNG, or WebP (Max 5 MB)
                </span>
              )}
            </div>

            {errors.image && (
              <p className="text-[#DC2626] text-xs mt-1">{errors.image}</p>
            )}

            {formData.imagePreview && (
              <div className="relative inline-block mt-3">
                <img
                  src={formData.imagePreview}
                  alt="Selected upload preview"
                  className="h-28 w-44 object-cover rounded-lg border border-[#E5E7EB]"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  aria-label="Remove uploaded image"
                  className="absolute -top-2 -right-2 bg-white text-[#1F2937] hover:text-[#DC2626] border border-[#E5E7EB] rounded-full p-1 shadow cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <label className="flex items-start gap-2 text-xs text-[#6B7280] pt-1">
            <input
              type="checkbox"
              checked={formData.declared}
              onChange={(e) =>
                setFormData({ ...formData, declared: e.target.checked })
              }
              className="mt-0.5"
            />
            <span>
              I confirm that the details entered are accurate and understand this frontend demo stores submissions only in the current browser session.
            </span>
          </label>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-[#1F2937] hover:bg-gray-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold cursor-pointer"
            >
              Submit Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}