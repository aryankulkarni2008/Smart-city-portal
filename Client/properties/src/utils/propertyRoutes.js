/**
 * Resolve module-relative routes so Find Your Home works seamlessly both
 * standalone (/, /housing-property, /properties) and nested inside the
 * unified Smart City Portal shell (/properties/*).
 */
export function getPropertyBasePath(pathname = "/") {
  if (pathname === "/properties" || pathname.startsWith("/properties/")) {
    return "/properties";
  }
  if (pathname === "/housing-property" || pathname.startsWith("/housing-property/")) {
    return "/housing-property";
  }
  if (typeof document !== "undefined" && document.querySelector(".app-shell")) {
    return "/properties";
  }
  return "";
}

export function getPropertyHomePath(pathname = "/") {
  const base = getPropertyBasePath(pathname);
  return base || "/";
}

export function getPropertyCategoryPath(categoryId, pathname = "/") {
  const base = getPropertyBasePath(pathname);
  return `${base}/category/${categoryId}`;
}
