import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Building2, Heart, Plus } from "lucide-react";
import { getPropertyHomePath } from "../../utils/propertyRoutes";

export default function PropertyHeader({
  savedCount = 0,
  onOpenSaved,
  onPostPropertyClick,
}) {
  const location = useLocation();
  const homePath = getPropertyHomePath(location.pathname);
  const isHome =
    location.pathname === "/" ||
    location.pathname === "/housing-property" ||
    location.pathname === "/properties" ||
    location.pathname === "/properties/";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface-white/95 backdrop-blur-md">
      <div className="prop-header-inner mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to={homePath} className="prop-brand-link flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-surface-white shadow-sm">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold tracking-tight text-text-heading sm:text-base truncate">
              Ahilyanagar Properties
            </p>
            <p className="hidden sm:block text-[11px] font-medium text-text-muted truncate">
              Smart City Housing &amp; Property Portal
            </p>
          </div>
        </Link>

        {isHome && (
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-5 text-xs font-semibold text-text-heading lg:flex"
          >
            <a href="#categories-section" className="transition-colors hover:text-brand-primary">
              Categories
            </a>
            <a href="#featured-posters" className="transition-colors hover:text-brand-primary">
              Featured Posters
            </a>
            <a href="#gis-map" className="transition-colors hover:text-brand-primary">
              GIS Map
            </a>
            <a href="#builders-section" className="transition-colors hover:text-brand-primary">
              Builders
            </a>
          </nav>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSaved}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-white px-3 py-2 text-xs font-semibold text-text-heading transition-colors hover:border-brand-primary hover:bg-surface-soft hover:text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
          >
            <Heart
              className={`h-4 w-4 ${
                savedCount > 0 ? "fill-brand-primary text-brand-primary" : "text-brand-primary"
              }`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Saved</span>
            <span className="rounded-full bg-surface-pale px-1.5 py-0.5 text-[11px] font-bold text-brand-dark">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onPostPropertyClick}
            className="prop-btn-primary inline-flex items-center gap-1.5 rounded-xl bg-brand-primary px-3.5 py-2 text-xs font-bold text-surface-white shadow-sm transition-colors hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-primary/30 sm:px-4"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Post Property FREE</span>
            <span className="sm:hidden">Post</span>
          </button>
        </div>
      </div>
    </header>
  );
}
