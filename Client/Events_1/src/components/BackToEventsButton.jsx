import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getEventsHomePath } from "../utils/eventRoutes";

export default function BackToEventsButton() {
  const { pathname } = useLocation();
  const homePath = getEventsHomePath(pathname);

  return (
    <Link
      to={homePath}
      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#DC2626] hover:underline"
    >
      <ArrowLeft className="w-4 h-4" />
      <span>Back to Events</span>
    </Link>
  );
}
