import React from "react";
import { Link, useLocation } from "react-router-dom";
import { getEventsBasePath, getEventsHomePath } from "../utils/eventRoutes";

export default function Footer({ onOpenRegister }) {
  const { pathname } = useLocation();
  const basePath = getEventsBasePath(pathname);
  const homePath = getEventsHomePath(pathname);

  const scrollToPastEvents = () => {
    window.setTimeout(() => {
      document.getElementById("past-events")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <footer className="bg-[#FFF7F7] border-t border-[#E5E7EB] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <h3 className="text-lg font-bold text-[#1F2937] mb-2">Ahilyanagar Event Portal</h3>
            <p className="text-[#6B7280] leading-relaxed">
              Connecting citizens with festivals, public celebrations, cultural programs and community activities across Ahilyanagar.
            </p>
            <p className="text-xs text-[#6B7280] mt-3">
              Frontend demonstration portal using sample data. Verify official civic notices directly with local authorities.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#1F2937] mb-3">Explore Events</h4>
            <ul className="space-y-2 text-[#6B7280]">
              <li><Link to={homePath} className="hover:text-[#DC2626]">About the Event Portal</Link></li>
              <li><Link to={homePath} className="hover:text-[#DC2626]">Explore Events</Link></li>
              <li><Link to={`${basePath}/festivals`} className="hover:text-[#DC2626]">Festivals and Celebrations</Link></li>
              <li><Link to={`${basePath}/public-meetings`} className="hover:text-[#DC2626]">Public Meetings</Link></li>
              <li>
                <Link to={`${homePath}#past-events`} onClick={scrollToPastEvents} className="hover:text-[#DC2626]">
                  Past Event Highlights
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1F2937] mb-3">Participation</h4>
            <ul className="space-y-2 text-[#6B7280]">
              <li>
                <button type="button" onClick={onOpenRegister} className="hover:text-[#DC2626] cursor-pointer">
                  Register Your Event
                </button>
              </li>
              <li><Link to={`${basePath}/navratri`} className="hover:text-[#DC2626]">Navratri Celebrations</Link></li>
              <li><Link to={`${basePath}/diwali`} className="hover:text-[#DC2626]">Diwali Events</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#1F2937] mb-3">Important Links</h4>
            <ul className="space-y-2 text-[#6B7280]">
              <li>
                <a href="https://amc.gov.in/en/zone-3/" target="_blank" rel="noreferrer" className="hover:text-[#DC2626]">
                  Municipal Grievance Forum (AMC)
                </a>
              </li>
              <li>
                <a href="https://nagarzp.gov.in/en/standing-commitee-meeting-proceeding/" target="_blank" rel="noreferrer" className="hover:text-[#DC2626]">
                  Zilla Parishad Proceedings
                </a>
              </li>
              <li><span className="text-xs">Privacy Information (Demo Portal Notice)</span></li>
              <li><span className="text-xs">Terms and Conditions (Frontend Demo)</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#E5E7EB] mt-8 pt-6 text-center text-xs text-[#6B7280]">
          Integrated Smart City Management System – Ahilyanagar Events Module (Frontend Demo)
        </div>
      </div>
    </footer>
  );
}