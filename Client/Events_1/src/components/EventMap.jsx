import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { getMapsDirectionsUrl } from "../data/eventsData";

// Only uses approximate city center for Ahilyanagar overview; address-based directions used for specific venues
const AHILYANAGAR_OVERVIEW = [19.0948, 74.748];

const DIRECTORY_PLACES = [
  { name: "Shri Vishal Ganpati Mandir & Devasthan Trust", group: "Ganesh Mandals", address: "Old Maliwada Road, behind Old Bus Stand, Maliwada, Ahilyanagar, Maharashtra 414001." },
  { name: "Shami Ganpati Temple & Mandal", group: "Ganesh Mandals", address: "Delhi Gate Road, Bagroja Hudco Colony, Sarjepura City, Ahilyanagar, Maharashtra 414001." },
  { name: "Mohata Devi Temple", group: "Devi Temples", address: "Mohate, Pathardi Taluka, Ahilyanagar District, Maharashtra 414102." },
  { name: "Shree Tulja Bhavani Mandir", group: "Devi Temples", address: "Bhagat Wada, Burhan Nagar, Ahilyanagar, Maharashtra 414002." },
  { name: "Shri Swami Samartha Phataka Mart", group: "Diwali Market Areas", address: "Shop No. 10, Miskin Nagar, behind Ganga Udyan Road, Savedi, Ahilyanagar." },
  { name: "Santosh Todkar Wholesale Fataka Mart", group: "Diwali Market Areas", address: "Ahilyanagar–Daund Road, Arangaon." },
  { name: "Ahilyanagar Municipal Civic Area", group: "Public Event Locations", address: "Savedi / Anand Nagar, Ahilyanagar, Maharashtra." },
];

export default function EventMap() {
  const [filterGroup, setFilterGroup] = useState("All");

  const visiblePlaces =
    filterGroup === "All"
      ? DIRECTORY_PLACES
      : DIRECTORY_PLACES.filter((p) => p.group === filterGroup);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2937]">
          Explore Events Across Ahilyanagar
        </h2>
        <p className="text-[#6B7280] mt-1">
          Find the important festival locations, cultural landmarks and event venues across the city.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {["All", "Ganesh Mandals", "Devi Temples", "Diwali Market Areas", "Public Event Locations"].map(
          (grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setFilterGroup(grp)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                filterGroup === grp
                  ? "bg-[#DC2626] text-white border-[#DC2626]"
                  : "bg-white text-[#1F2937] border-[#E5E7EB] hover:bg-[#FEF2F2]"
              }`}
            >
              {grp}
            </button>
          )
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 h-80 sm:h-96 rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-sm">
          <MapContainer center={AHILYANAGAR_OVERVIEW} zoom={12} className="h-full w-full z-0">
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={AHILYANAGAR_OVERVIEW}>
              <Popup>
                <div className="text-xs">
                  <p className="font-bold">Ahilyanagar City Overview</p>
                  <p>Use address-based Google Maps links for exact venue routing.</p>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>

        <div className="lg:col-span-5 space-y-3 max-h-96 overflow-y-auto pr-1">
          {visiblePlaces.map((place) => (
            <div
              key={place.name}
              className="bg-white border border-[#E5E7EB] rounded-xl p-3.5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-semibold text-[#DC2626]">{place.group}</span>
                <h3 className="text-sm font-bold text-[#1F2937]">{place.name}</h3>
                <p className="text-xs text-[#6B7280] mt-1">{place.address}</p>
              </div>
              <a
                href={getMapsDirectionsUrl(place.address, place.name)}
                target="_blank"
                rel="noreferrer"
                className="mt-2.5 inline-block text-xs font-semibold text-[#DC2626] hover:underline"
              >
                Open Directions in Google Maps →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}