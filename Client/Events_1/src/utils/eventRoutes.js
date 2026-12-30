import { CATEGORIES } from "../data/eventsData";

export const CATEGORY_ALIASES = {
  "cultural-events": "Cultural Programs",
  "civic-events": "Public Meetings",
  diwali: "Diwali Events",
};

/**
 * Resolve module-relative base path so Events works both nested inside the
 * unified Smart City Portal shell (/events/*) and standalone (/).
 */
export function getEventsBasePath(pathname = "/") {
  if (pathname === "/events" || pathname.startsWith("/events/")) {
    return "/events";
  }
  if (typeof document !== "undefined" && document.querySelector(".app-shell")) {
    return "/events";
  }
  return "";
}

export function getEventsHomePath(pathname = "/") {
  const base = getEventsBasePath(pathname);
  return base || "/";
}

export function getCategorySlug(category) {
  return encodeURIComponent(category.toLowerCase().replace(/\s+/g, "-"));
}

export function getEventCategoryRoute(category, pathname = "/") {
  const base = getEventsBasePath(pathname);
  if (category === "Ganesh Festival") return `${base}/ganesh-festival`;
  if (category === "Navratri") return `${base}/navratri`;
  if (category === "Diwali Events") return `${base}/diwali`;
  if (category === "Public Meetings") return `${base}/public-meetings`;
  return `${base}/category/${getCategorySlug(category)}`;
}

export function resolveCategoryFromSlug(slug = "") {
  const normalized = slug.trim().toLowerCase();
  if (!normalized) return null;
  if (CATEGORY_ALIASES[normalized]) return CATEGORY_ALIASES[normalized];
  return (
    CATEGORIES.find((c) => c.toLowerCase().replace(/\s+/g, "-") === normalized) ||
    null
  );
}
