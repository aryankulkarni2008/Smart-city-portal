/**
 * Builds an external Google Maps directions URL for a given place.
 */
export function buildDirectionsUrl(name, address, lat, lng) {
  if (typeof lat === 'number' && typeof lng === 'number') {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  }
  const query = encodeURIComponent(`${name} ${address || 'Ahilyanagar, Maharashtra'}`.trim());
  return `https://www.google.com/maps/dir/?api=1&destination=${query}`;
}

/**
 * Builds an embeddable Google Maps query URL (fallback when coordinates aren't used).
 */
export function buildEmbedUrl(name, address) {
  const query = encodeURIComponent(`${name} ${address || 'Ahilyanagar, Maharashtra'}`.trim());
  return `https://www.google.com/maps?q=${query}&output=embed`;
}

/**
 * Infers dietary tag ('Pure Veg' | 'Non-Veg' | 'Veg & Non-Veg' | null) from text fields.
 */
export function inferFoodBadge(item) {
  const text = [
    item.category,
    item.type,
    item.cuisine,
    item.specialties,
    item.menu,
    item.mustTry,
    item.highlights,
    item.info,
    item.plans,
    item.features,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  const hasPureVeg = /\bpure[- ]?veg\b|\bpure vegetarian\b|\b100% eggless\b|\bvegetarian\b/.test(text);
  const hasNonVeg = /\bnon[- ]?veg\b|\bchicken\b|\bmutton\b|\bbiryani\b|\bkheema\b|\begg bhurji\b|\bmughlai\b/.test(text);

  if (hasPureVeg && !hasNonVeg) return 'Pure Veg';
  if (hasNonVeg && (/\bveg\b/.test(text) && !hasPureVeg)) return 'Veg & Non-Veg';
  if (hasNonVeg) return 'Non-Veg';
  if (/\bveg\b/.test(text)) return 'Pure Veg';
  return null;
}
