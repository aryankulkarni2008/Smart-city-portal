import React, { useRef, useState } from "react";
import { Upload, X, Trash2 } from "lucide-react";

const FALLBACK_IMAGE =
  "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQr_RRxkFubtT06S1j3CQDT2_HHf0qB7JcHHFUOVfLRy0K0ZfpTSfdYu9Dc2ciQwvSAH7vJYOXzrZ6Yjtg";

const PAST_HIGHLIGHTS = [
  {
    id: "pe-1",
    title: "Ram Navami Utsav",
    location: "Ahilyanagar",
    description: "Traditional Ram Rath procession, temple decorations, and devotional bhajans.",
    gallery: [
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1597149969840-f4ae4bd31931?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "pe-2",
    title: "Hanuman Jayanti",
    location: "Ahilyanagar",
    description: "Morning temple prayers, Hanuman Chalisa recitals, and mahaprasad distribution.",
    gallery: [
      "https://images.unsplash.com/photo-1564507592333-c66bdc6ef0f6?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1589643788387-f1ee64b3f1b7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1571659319109-1c1f9517f9df?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1583241800698-e8ab01830a7c?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "pe-3",
    title: "Dahi Handi Utsav",
    location: "Ahilyanagar",
    description: "Govinda mandal human pyramids, traditional drums, and festive street celebrations.",
    gallery: [
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "pe-4",
    title: "Ganesh Visarjan",
    location: "Ahilyanagar",
    description: "Grand immersion procession with dhol-tasha pathaks and decorated tableaux.",
    gallery: [
      "https://images.unsplash.com/photo-1567591414240-e9c1e59f3e06?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1571407987763-f6ff5b5d2c3e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1609930460589-e5e8a10e46bf?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1615397323261-cd9e42f3d0e9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1591181589721-4f0e7a6a06d3?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "pe-5",
    title: "Navratri Celebrations",
    location: "Ahilyanagar",
    description: "Nine nights of Devi darshan, traditional garba, dandiya, and folk performances.",
    gallery: [
      "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "pe-6",
    title: "Diwali Celebrations",
    location: "Ahilyanagar",
    description: "Festival of lights, lit diyas, rangoli displays, and festive evening markets.",
    gallery: [
      "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1607344645866-009c7d5b6e3d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1577083552431-6e5fd01988a5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1531913764164-f85c0d69a2e6?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1498936178812-4b2e558d2937?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "pe-7",
    title: "Shiv Jayanti",
    location: "Ahilyanagar",
    description: "Commemorative rally, traditional percussion ensembles, and cultural tributes.",
    gallery: [
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1571659319109-1c1f9517f9df?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "pe-8",
    title: "Cultural Programs",
    location: "Ahilyanagar",
    description: "Classical dance recitals, music concerts, drama, and local stage performances.",
    gallery: [
      "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "pe-9",
    title: "Sports Competitions",
    location: "Ahilyanagar",
    description: "Inter-club tournaments, athletics meets, and youth championship matches.",
    gallery: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1530137073520-4ea6e9dfd0f2?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "pe-10",
    title: "Community Events",
    location: "Ahilyanagar",
    description: "Civic awareness drives, public welfare camps, and citizen meetups.",
    gallery: [
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=900&q=80",
    ],
  },
];

export default function PastEvents() {
  const [activeItem, setActiveItem] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({ eventName: "", eventDate: "", eventLocation: "" });
  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [uploadErrors, setUploadErrors] = useState({});
  const [uploadSuccess, setUploadSuccess] = useState("");
  const fileInputRef = useRef(null);

  const handlePhotoChange = (event) => {
    const files = Array.from(event.target.files || []);
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    const validFiles = files.filter((file) => allowedTypes.includes(file.type));
    const remainingSlots = Math.max(0, 10 - selectedPhotos.length);
    const acceptedFiles = validFiles.slice(0, remainingSlots);
    const newPhotos = acceptedFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    if (files.length > 10 || selectedPhotos.length + validFiles.length > 10) {
      setUploadErrors((prev) => ({ ...prev, photos: "You can upload a maximum of 10 photos." }));
    } else if (validFiles.length !== files.length) {
      setUploadErrors((prev) => ({ ...prev, photos: "Only JPG, JPEG, PNG, and WEBP photos are supported." }));
    } else {
      setUploadErrors((prev) => ({ ...prev, photos: null }));
    }
    setSelectedPhotos((prev) => [...prev, ...newPhotos]);
  };

  const removePhoto = (index) => {
    setSelectedPhotos((prev) => {
      const next = [...prev];
      URL.revokeObjectURL(next[index].preview);
      next.splice(index, 1);
      return next;
    });
  };

  const submitPastEventPhotos = (event) => {
    event.preventDefault();
    const errors = {};
    if (!uploadForm.eventName.trim()) errors.eventName = "Event name is required.";
    if (!uploadForm.eventDate) errors.eventDate = "Event date is required.";
    if (!uploadForm.eventLocation.trim()) errors.eventLocation = "Event location is required.";
    if (selectedPhotos.length === 0) errors.photos = "Select at least one event photo.";
    setUploadErrors(errors);
    if (Object.keys(errors).length) return;

    setUploadSuccess("Your past-event photos were submitted successfully.");
    setUploadForm({ eventName: "", eventDate: "", eventLocation: "" });
    selectedPhotos.forEach((photo) => URL.revokeObjectURL(photo.preview));
    setSelectedPhotos([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <section id="past-events" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937]">
          Past Events &amp; Celebration Highlights
        </h2>
        <p className="text-[#6B7280] mt-1">
          Relive the memorable celebrations, community participation and cultural moments of Ahilyanagar.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {PAST_HIGHLIGHTS.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="h-36 w-full bg-[#FEF2F2] overflow-hidden">
                <img
                  src={item.gallery?.[0] || FALLBACK_IMAGE}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-3.5">
                <h3 className="text-sm font-bold text-[#1F2937]">{item.title}</h3>
                <p className="text-xs font-medium text-[#DC2626] mt-0.5">{item.location}</p>
                <p className="text-xs text-[#6B7280] mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
            <div className="px-3.5 pb-3.5">
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className="w-full py-2 px-3 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] text-xs font-semibold transition-colors cursor-pointer"
              >
                View Gallery
              </button>
            </div>
          </div>
        ))}
      </div>

      {activeItem && (
        <div
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E5E7EB]"
          >
            <div className="relative p-5 border-b border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close gallery preview"
                className="absolute top-3 right-3 bg-white text-[#1F2937] hover:text-[#DC2626] p-2 rounded-full shadow cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="text-lg font-bold text-[#1F2937] pr-12">{activeItem.title}</h3>
              <p className="text-xs font-semibold text-[#DC2626] mt-1">{activeItem.location}</p>
              <p className="text-sm text-[#6B7280] mt-2">{activeItem.description}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-5">
              {activeItem.gallery.map((photo, index) => (
                <img
                  key={`${activeItem.id}-${index}`}
                  src={photo}
                  alt={`${activeItem.title} gallery photo ${index + 1}`}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="w-full h-48 object-cover rounded-xl border border-[#E5E7EB]"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-10 overflow-hidden rounded-2xl border border-[#FEE2E2] bg-gradient-to-r from-[#FEF2F2] to-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#DC2626]">Local Competitions & Workshops</p>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#1F2937] mt-1">Share Your Event Memories!</h3>
          <p className="text-sm text-[#6B7280] mt-2 max-w-2xl">
            Have you organised a local competition or workshop? Share your event photographs with the Ahilyanagar community.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setUploadSuccess("");
            setUploadOpen(true);
          }}
          className="inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-5 py-3 rounded-xl shrink-0 cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          Upload Your Past Event Photos
        </button>
      </div>

      {uploadOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-[#E5E7EB] my-8">
            <div className="flex items-center justify-between p-5 border-b border-[#E5E7EB]">
              <h3 className="text-lg font-bold text-[#1F2937]">Upload Past Event Photos</h3>
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                aria-label="Close upload form"
                className="text-[#6B7280] hover:text-[#DC2626] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={submitPastEventPhotos} className="p-5 space-y-4 text-sm" noValidate>
              <div>
                <label className="block font-medium text-[#1F2937] mb-1">Event Name *</label>
                <input
                  type="text"
                  value={uploadForm.eventName}
                  onChange={(e) => setUploadForm((prev) => ({ ...prev, eventName: e.target.value }))}
                  className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 focus:outline-none focus:border-[#DC2626]"
                />
                {uploadErrors.eventName && <p className="text-xs text-[#DC2626] mt-1">{uploadErrors.eventName}</p>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#1F2937] mb-1">Event Date *</label>
                  <input
                    type="date"
                    value={uploadForm.eventDate}
                    onChange={(e) => setUploadForm((prev) => ({ ...prev, eventDate: e.target.value }))}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 focus:outline-none focus:border-[#DC2626]"
                  />
                  {uploadErrors.eventDate && <p className="text-xs text-[#DC2626] mt-1">{uploadErrors.eventDate}</p>}
                </div>
                <div>
                  <label className="block font-medium text-[#1F2937] mb-1">Event Location *</label>
                  <input
                    type="text"
                    value={uploadForm.eventLocation}
                    onChange={(e) => setUploadForm((prev) => ({ ...prev, eventLocation: e.target.value }))}
                    className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2 focus:outline-none focus:border-[#DC2626]"
                  />
                  {uploadErrors.eventLocation && <p className="text-xs text-[#DC2626] mt-1">{uploadErrors.eventLocation}</p>}
                </div>
              </div>
              <div>
                <label className="block font-medium text-[#1F2937] mb-1.5">Upload Event Photos from Gallery *</label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  multiple
                  onChange={handlePhotoChange}
                  className="block w-full text-xs text-[#6B7280] file:mr-3 file:border-0 file:rounded-lg file:bg-[#FEF2F2] file:px-4 file:py-2 file:font-semibold file:text-[#DC2626]"
                />
                <p className="text-xs text-[#6B7280] mt-1">JPG, JPEG, PNG or WEBP. Maximum 10 photos.</p>
                {uploadErrors.photos && <p className="text-xs text-[#DC2626] mt-1">{uploadErrors.photos}</p>}
                {selectedPhotos.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-3">
                    {selectedPhotos.map((photo, index) => (
                      <div key={photo.preview} className="relative">
                        <img src={photo.preview} alt={`Selected event photo ${index + 1}`} className="h-20 w-full object-cover rounded-lg border border-[#E5E7EB]" />
                        <button
                          type="button"
                          onClick={() => removePhoto(index)}
                          aria-label={`Remove selected photo ${index + 1}`}
                          className="absolute -top-2 -right-2 bg-white text-[#DC2626] border border-[#E5E7EB] rounded-full p-1 shadow cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {uploadSuccess && (
                <div className="rounded-lg bg-[#FEF2F2] border border-[#FEE2E2] text-[#B91C1C] px-3 py-2 text-xs font-semibold">
                  {uploadSuccess}
                </div>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setUploadOpen(false)} className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-[#1F2937]">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}