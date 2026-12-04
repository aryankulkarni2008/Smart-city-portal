import React from "react";
import { X, Phone, MessageCircle } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { LOCALITY_COORDINATES } from "../../data/ahilyanagarPropertyData";

export default function PropertyDetailsModal({ item, onClose }) {
  if (!item) return null;

  const isAgent = Boolean(item.mahareraNo);
  const title = isAgent ? item.agencyName : item.name;
  const address = isAgent ? item.officeAddress : item.address;
  const coords = LOCALITY_COORDINATES[item.locality] || [19.0948, 74.7492];
  const telHref = (item.contact || "").replace(/[^\d+]/g, "");
  const waDigits = (item.contact || "").replace(/[^\d]/g, "");

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full border border-[#E5E7EB] shadow-2xl overflow-hidden my-8">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] bg-[#FFF7F7]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
              {isAgent ? "MahaRERA Registered Agent Record" : item.leaseLabel || item.listingType}
            </span>
            <h3 className="text-lg font-bold text-[#1F2937]">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#1F2937] hover:bg-[#FEE2E2]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {item.image && (
            <img
              src={item.image}
              alt={title}
              className="w-full h-56 object-cover rounded-xl border border-[#E5E7EB]"
            />
          )}

          {!isAgent && (
            <p className="text-xl font-extrabold text-[#DC2626]">
              {item.priceLabel || "Not provided"}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#FFF7F7] p-4 rounded-xl border border-[#FEE2E2]">
            {isAgent ? (
              <>
                <div>
                  <span className="text-[#6B7280] block">Agent Name</span>
                  <strong className="text-[#1F2937]">{item.agentName}</strong>
                </div>
                <div>
                  <span className="text-[#6B7280] block">MahaRERA Registration</span>
                  <strong className="text-[#DC2626]">{item.mahareraNo}</strong>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-[#6B7280] block">Specialization</span>
                  <strong className="text-[#1F2937]">{item.specialization}</strong>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-[#6B7280] block">Brokerage</span>
                  <strong className="text-[#1F2937]">{item.brokerage}</strong>
                </div>
              </>
            ) : (
              <>
                <div className="sm:col-span-2">
                  <span className="text-[#6B7280] block">Configuration</span>
                  <strong className="text-[#1F2937]">{item.configuration || "Not provided"}</strong>
                </div>
                <div>
                  <span className="text-[#6B7280] block">Plot Area</span>
                  <strong className="text-[#1F2937]">{item.plotArea || "Not provided"}</strong>
                </div>
                <div>
                  <span className="text-[#6B7280] block">Built-up / Carpet Area</span>
                  <strong className="text-[#1F2937]">
                    {item.builtUpArea || "Not provided"}
                    {item.carpetArea ? ` (Carpet: ${item.carpetArea})` : ""}
                  </strong>
                </div>
                <div>
                  <span className="text-[#6B7280] block">Owner</span>
                  <strong className="text-[#1F2937]">{item.ownerName || "Not provided"}</strong>
                </div>
                <div>
                  <span className="text-[#6B7280] block">Contact</span>
                  <strong className="text-[#1F2937]">{item.contact || "Not provided"}</strong>
                </div>
              </>
            )}

            <div>
              <span className="text-[#6B7280] block">Landmark</span>
              <strong className="text-[#1F2937]">{item.landmark || "Not provided"}</strong>
            </div>
            <div>
              <span className="text-[#6B7280] block">Locality</span>
              <strong className="text-[#1F2937]">{item.locality || "Not provided"}</strong>
            </div>
            <div className="sm:col-span-2">
              <span className="text-[#6B7280] block">Full Address</span>
              <strong className="text-[#1F2937]">{address || "Not provided"}</strong>
            </div>
          </div>

          <div className="h-52 w-full rounded-xl overflow-hidden border border-[#E5E7EB]">
            <MapContainer center={coords} zoom={13} className="h-full w-full" scrollWheelZoom={false}>
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={coords}>
                <Popup>
                  <span className="font-semibold">{title}</span>
                  <br />
                  <span className="text-xs">{item.locality || "Ahilyanagar"}</span>
                </Popup>
              </Marker>
            </MapContainer>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {telHref && (
              <a
                href={`tel:${telHref}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold px-4 py-2.5 transition"
              >
                <Phone className="w-4 h-4" />
                Call {item.contact}
              </a>
            )}
            {waDigits && (
              <a
                href={`https://wa.me/${waDigits}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] text-xs font-semibold px-4 py-2.5 border border-[#FEE2E2] transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}