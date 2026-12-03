import React, { useState } from "react";
import { X } from "lucide-react";

const FALLBACK_IMAGE =
  "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQr_RRxkFubtT06S1j3CQDT2_HHf0qB7JcHHFUOVfLRy0K0ZfpTSfdYu9Dc2ciQwvSAH7vJYOXzrZ6Yjtg";

const PAST_HIGHLIGHTS = [
  {
    id: "pe-1",
    title: "Ram Navami Utsav",
    location: "Ahilyanagar",
    description: "Traditional Ram Rath procession, temple decorations, and devotional bhajans.",
    image:
      "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSHcswPr2GycsrAGXmgMnv7jV4utY9KuTLXDs1yyY6MQAnK3xqEGo-KtYyd6LcjGWN0JIPbSLzYU_eVlUg",
  },
  {
    id: "pe-2",
    title: "Hanuman Jayanti",
    location: "Ahilyanagar",
    description: "Morning temple prayers, Hanuman Chalisa recitals, and mahaprasad distribution.",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRUf5iLHtyTR2sXITujZn1jV-gIn3zV-PLWxbCyP8XaQjAupU28_P_hPft3tVqytNmYJvu0ILvbwd88t-k",
  },
  {
    id: "pe-3",
    title: "Dahi Handi Utsav",
    location: "Ahilyanagar",
    description: "Govinda mandal human pyramids, traditional drums, and festive street celebrations.",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQt25QITob_MV9ZEu_UbyKFk_TRD476fbg35nbo-_mY_rfGb-xAGSsUv8chGQRJ7wV3sBzlRbXuWwdHWNs",
  },
  {
    id: "pe-4",
    title: "Ganesh Visarjan",
    location: "Ahilyanagar",
    description: "Grand immersion procession with dhol-tasha pathaks and decorated tableaux.",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQr_RRxkFubtT06S1j3CQDT2_HHf0qB7JcHHFUOVfLRy0K0ZfpTSfdYu9Dc2ciQwvSAH7vJYOXzrZ6Yjtg",
  },
  {
    id: "pe-5",
    title: "Navratri Celebrations",
    location: "Ahilyanagar",
    description: "Nine nights of Devi darshan, traditional garba, dandiya, and folk performances.",
    image:
      "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTNqg1KUnLqEXKviRTeikeJ3xkoPAh2pQK3QiYPUJSGwqZQM3DBLVFzbLXvvS-VDNMrBk0SQNZON1ld0ZA",
  },
  {
    id: "pe-6",
    title: "Diwali Celebrations",
    location: "Ahilyanagar",
    description: "Festival of lights, lit diyas, rangoli displays, and festive evening markets.",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSkO5E4i4PTglZTF9AhaFrX3zDYV7C9iflXoYdURcFCfcLcHw6S5Un1pz2kIy1DYpVq3pQaOZ9ueJPvHIQ",
  },
  {
    id: "pe-7",
    title: "Shiv Jayanti",
    location: "Ahilyanagar",
    description: "Commemorative rally, traditional percussion ensembles, and cultural tributes.",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQcLcyU9e3WxLrHkjX9jQZKjp-Yb4T1IIFIkJneXyX6nGFz_WV6GgGGviolPnLLLYLvbFtQKl93TPriNOU",
  },
  {
    id: "pe-8",
    title: "Cultural Programs",
    location: "Ahilyanagar",
    description: "Classical dance recitals, music concerts, drama, and local stage performances.",
    image:
      "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcR6XCI_7SY5e4eEWZTT3teEZXbTienNX3OFex1YWexQWTwbegoYNvwaehY5PSmBVGIRxpW8J_9w0KC-GoI",
  },
  {
    id: "pe-9",
    title: "Sports Competitions",
    location: "Ahilyanagar",
    description: "Inter-club tournaments, athletics meets, and youth championship matches.",
    image:
      "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTgHZPz0NxsCxtXKNyQ4uvo-tWybWfAuoNAyBbQ9ImAVYE7-5UoU3jBG_dKtw2YNrRgSKNNhQ5qGfhm3vg",
  },
  {
    id: "pe-10",
    title: "Community Events",
    location: "Ahilyanagar",
    description: "Civic awareness drives, public welfare camps, and citizen meetups.",
    image:
      "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSMUNy7dLD7Cih3ovjHtv9AMc-L0jxYfw7-6Au3tNj5iUUaKzvBqC4FVvToxQyqzFJW36zLZa55MFhQT_M",
  },
];

export default function PastEvents() {
  const [activeItem, setActiveItem] = useState(null);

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
                  src={item.image}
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
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E5E7EB]"
          >
            <div className="relative h-64 bg-[#FEF2F2]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close gallery preview"
                className="absolute top-3 right-3 bg-white text-[#1F2937] hover:text-[#DC2626] p-2 rounded-full shadow cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-[#1F2937]">{activeItem.title}</h3>
              <p className="text-xs font-semibold text-[#DC2626] mt-1">{activeItem.location}</p>
              <p className="text-sm text-[#6B7280] mt-2 leading-relaxed">
                {activeItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}