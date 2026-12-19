const photoModules = import.meta.glob(
  "../assets/tourism-photos/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    import: "default",
  }
);

export const TOURISM_PHOTOS = Object.fromEntries(
  Object.entries(photoModules).map(([modulePath, assetUrl]) => {
    const filename = modulePath.split("/").pop();
    return [`/tourism-photos/${filename}`, assetUrl];
  })
);

export function resolveTourismImage(
  path,
  fallbackPath = "/tourism-photos/fort-main-gate.jpg"
) {
  const fallbackUrl = TOURISM_PHOTOS[fallbackPath] || "";
  if (!path) return fallbackUrl;
  if (TOURISM_PHOTOS[path]) return TOURISM_PHOTOS[path];
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return fallbackUrl || path;
}

export const HERO_IMAGE = resolveTourismImage(
  "/tourism-photos/vishal-ganpati-mandir.jpg",
  "/tourism-photos/chand-bibi-mahal.jpg"
);

export const HERO_FALLBACK_IMAGE = resolveTourismImage(
  "/tourism-photos/chand-bibi-mahal.jpg",
  "/tourism-photos/salabat-khan-tomb-2.jpg"
);
