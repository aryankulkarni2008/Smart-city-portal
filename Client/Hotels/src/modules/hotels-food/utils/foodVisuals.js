function encodeSvg(svgMarkup) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svgMarkup.trim())}`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const HOTEL_POSTER_CACHE = new Map();

export function getHotelPosterUrl(hotel) {
  const key = `${hotel?.id || 'hotel'}-${hotel?.name || ''}`;
  if (HOTEL_POSTER_CACHE.has(key)) return HOTEL_POSTER_CACHE.get(key);

  const palettes = [
    ['#DC2626', '#991B1B', '#FEF2F2'],
    ['#B91C1C', '#7F1D1D', '#FFF7F7'],
    ['#E11D48', '#9F1239', '#FFF1F2'],
    ['#C2410C', '#7C2D12', '#FFF7ED'],
  ];
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) % 997;
  }
  const [c1, c2, c3] = palettes[hash % palettes.length];
  const areaLabel = escapeXml(hotel?.area || 'Ahilyanagar');
  const titleWords = String(hotel?.name || 'Ahilyanagar Hotel').slice(0, 26);

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="380" fill="url(#bg)"/>
    <circle cx="540" cy="68" r="95" fill="rgba(255,255,255,0.10)"/>
    <circle cx="95" cy="315" r="110" fill="rgba(255,255,255,0.08)"/>
    <g transform="translate(365, 58)">
      <rect x="20" y="34" width="180" height="190" rx="14" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
      <rect x="55" y="10" width="110" height="24" rx="6" fill="rgba(255,255,255,0.28)"/>
      <rect x="44" y="58" width="28" height="24" rx="4" fill="${c3}"/>
      <rect x="96" y="58" width="28" height="24" rx="4" fill="${c3}"/>
      <rect x="148" y="58" width="28" height="24" rx="4" fill="${c3}"/>
      <rect x="44" y="100" width="28" height="24" rx="4" fill="${c3}"/>
      <rect x="96" y="100" width="28" height="24" rx="4" fill="${c3}"/>
      <rect x="148" y="100" width="28" height="24" rx="4" fill="${c3}"/>
      <rect x="44" y="142" width="28" height="24" rx="4" fill="${c3}"/>
      <rect x="96" y="142" width="28" height="24" rx="4" fill="${c3}"/>
      <rect x="148" y="142" width="28" height="24" rx="4" fill="${c3}"/>
      <rect x="86" y="180" width="48" height="44" rx="6" fill="rgba(255,255,255,0.92)"/>
    </g>
    <g transform="translate(38, 128)">
      <rect x="0" y="0" width="170" height="28" rx="14" fill="rgba(255,255,255,0.22)"/>
      <text x="14" y="19" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">${areaLabel}</text>
      <text x="0" y="72" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="800" fill="#FFFFFF">${escapeXml(titleWords)}</text>
      <text x="0" y="105" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="600" fill="rgba(255,255,255,0.9)">Ahilyanagar Dining &amp; Online Kitchen</text>
      <g transform="translate(0, 132)">
        <circle cx="18" cy="18" r="18" fill="rgba(255,255,255,0.22)"/>
        <path d="M12 11v14M16 11v14M20 11v7a3 3 0 0 1-3 3v4M25 11v14" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" fill="none"/>
        <text x="46" y="23" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">Freshly Prepared · Veg, Non-Veg &amp; Coolers</text>
      </g>
    </g>
  </svg>`;

  const uri = encodeSvg(svg);
  HOTEL_POSTER_CACHE.set(key, uri);
  return uri;
}

const FOOD_THUMB_CACHE = new Map();

const THUMB_THEMES = {
  poha: { bg1: '#FEF3C7', bg2: '#FDE68A', accent: '#D97706', plate: '#FFFBEB', shape: 'bowl' },
  misal: { bg1: '#FEE2E2', bg2: '#FECACA', accent: '#DC2626', plate: '#FFF7F7', shape: 'curry' },
  dosa: { bg1: '#FEF9C3', bg2: '#FDE047', accent: '#CA8A04', plate: '#FEFCE8', shape: 'dosa' },
  idli: { bg1: '#ECFDF5', bg2: '#D1FAE5', accent: '#059669', plate: '#FFFFFF', shape: 'idli' },
  paratha: { bg1: '#FFEDD5', bg2: '#FED7AA', accent: '#EA580C', plate: '#FFF7ED', shape: 'roti' },
  egg: { bg1: '#FEF3C7', bg2: '#FCD34D', accent: '#B45309', plate: '#FFFFFF', shape: 'egg' },
  chicken: { bg1: '#FEE2E2', bg2: '#FCA5A5', accent: '#B91C1C', plate: '#FFF5F5', shape: 'drumstick' },
  curry: { bg1: '#FFEDD5', bg2: '#FDBA74', accent: '#C2410C', plate: '#FFFBEB', shape: 'curry' },
  paneer: { bg1: '#FEF2F2', bg2: '#FECACA', accent: '#DC2626', plate: '#FFFFFF', shape: 'skewer' },
  dal: { bg1: '#FEF9C3', bg2: '#FACC15', accent: '#A16207', plate: '#FFFBEB', shape: 'bowl' },
  roti: { bg1: '#FEF3C7', bg2: '#FDBA74', accent: '#9A3412', plate: '#FFFBEB', shape: 'roti' },
  handi: { bg1: '#FEE2E2', bg2: '#FDBA74', accent: '#9A3412', plate: '#FFF7ED', shape: 'handi' },
  biryani: { bg1: '#FFEDD5', bg2: '#FB923C', accent: '#9A3412', plate: '#FFF7ED', shape: 'handi' },
  thali: { bg1: '#FEE2E2', bg2: '#FDBA74', accent: '#B91C1C', plate: '#FFFFFF', shape: 'thali' },
  lassi: { bg1: '#FEF2F2', bg2: '#FBCFE8', accent: '#DB2777', plate: '#FFFFFF', shape: 'glass' },
  cooler: { bg1: '#ECFDF5', bg2: '#A7F3D0', accent: '#059669', plate: '#FFFFFF', shape: 'glass' },
  coffee: { bg1: '#F5EFE6', bg2: '#D6B89C', accent: '#78350F', plate: '#FFFFFF', shape: 'coffee' },
  shake: { bg1: '#FCE7F3', bg2: '#F9A8D4', accent: '#BE185D', plate: '#FFFFFF', shape: 'glass' },
  icecream: { bg1: '#EFF6FF', bg2: '#BFDBFE', accent: '#2563EB', plate: '#FFFFFF', shape: 'scoop' },
  dessert: { bg1: '#FEF2F2', bg2: '#FDE68A', accent: '#B91C1C', plate: '#FFFBEB', shape: 'brownie' },
};

function renderDishSvgShape(shape, accent) {
  switch (shape) {
    case 'dosa':
      return `
        <ellipse cx="60" cy="68" rx="42" ry="22" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
        <path d="M26 70 L88 42 L95 72 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
        <circle cx="38" cy="56" r="7" fill="#16A34A"/>
        <circle cx="52" cy="52" r="7" fill="#DC2626"/>
      `;
    case 'idli':
      return `
        <ellipse cx="60" cy="66" rx="40" ry="22" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
        <ellipse cx="44" cy="62" rx="13" ry="9" fill="#F9FAFB" stroke="#D1D5DB" stroke-width="2"/>
        <ellipse cx="73" cy="60" rx="13" ry="9" fill="#F9FAFB" stroke="#D1D5DB" stroke-width="2"/>
        <circle cx="58" cy="74" r="8" fill="#EA580C"/>
      `;
    case 'egg':
      return `
        <circle cx="60" cy="60" r="34" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
        <ellipse cx="48" cy="58" rx="13" ry="16" fill="#FEF9C3" stroke="#E5E7EB" stroke-width="1.5"/>
        <circle cx="48" cy="60" r="7" fill="#F59E0B"/>
        <ellipse cx="73" cy="60" rx="13" ry="16" fill="#FEF9C3" stroke="#E5E7EB" stroke-width="1.5"/>
        <circle cx="73" cy="62" r="7" fill="#F59E0B"/>
      `;
    case 'drumstick':
      return `
        <circle cx="60" cy="62" r="35" fill="#FFFFFF" stroke="#FCA5A5" stroke-width="2"/>
        <path d="M40 68 C36 52, 54 40, 68 48 C76 53, 74 68, 62 72 L45 80 C41 82, 38 77, 40 68 Z" fill="#DC2626"/>
        <circle cx="78" cy="44" r="5" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
        <path d="M62 70 L78 55" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/>
      `;
    case 'skewer':
      return `
        <rect x="22" y="34" width="76" height="52" rx="14" fill="#FFFFFF" stroke="#FCA5A5" stroke-width="2"/>
        <line x1="30" y1="74" x2="90" y2="46" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
        <rect x="38" y="57" width="14" height="14" rx="3" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
        <rect x="55" y="49" width="14" height="14" rx="3" fill="#EF4444" stroke="#991B1B" stroke-width="1.5"/>
        <rect x="72" y="41" width="14" height="14" rx="3" fill="#16A34A" stroke="#166534" stroke-width="1.5"/>
      `;
    case 'roti':
      return `
        <circle cx="60" cy="60" r="36" fill="#FFFFFF" stroke="#FDBA74" stroke-width="2"/>
        <circle cx="60" cy="60" r="25" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
        <circle cx="52" cy="54" r="3" fill="#92400E"/>
        <circle cx="66" cy="58" r="2.5" fill="#92400E"/>
        <circle cx="56" cy="68" r="3" fill="#92400E"/>
      `;
    case 'handi':
      return `
        <path d="M32 54 H88 L82 82 C80 88, 40 88, 38 82 Z" fill="#B45309"/>
        <ellipse cx="60" cy="54" rx="28" ry="8" fill="#F59E0B"/>
        <path d="M48 40 Q52 30 48 24 M60 38 Q64 28 60 22 M72 40 Q76 30 72 24" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      `;
    case 'thali':
      return `
        <circle cx="60" cy="60" r="38" fill="#F9FAFB" stroke="#D1D5DB" stroke-width="3"/>
        <circle cx="44" cy="46" r="9" fill="#DC2626"/>
        <circle cx="66" cy="42" r="9" fill="#F59E0B"/>
        <circle cx="80" cy="58" r="8" fill="#16A34A"/>
        <circle cx="54" cy="70" r="13" fill="#FDE68A" stroke="#D97706" stroke-width="1.5"/>
        <circle cx="76" cy="76" r="7" fill="#FEF3C7"/>
      `;
    case 'glass':
      return `
        <path d="M42 36 H78 L72 90 H48 Z" fill="#FFFFFF" stroke="${accent}" stroke-width="2.5"/>
        <path d="M45 48 H75 L71 86 H49 Z" fill="${accent}" opacity="0.82"/>
        <line x1="65" y1="22" x2="58" y2="54" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="60" cy="42" r="10" fill="#FFFBEB"/>
      `;
    case 'coffee':
      return `
        <path d="M42 40 H78 L73 90 H47 Z" fill="#78350F"/>
        <ellipse cx="60" cy="40" rx="18" ry="6" fill="#F5EFE6" stroke="#78350F" stroke-width="2"/>
        <line x1="66" y1="22" x2="60" y2="42" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="60" cy="36" r="7" fill="#FFFFFF"/>
      `;
    case 'scoop':
      return `
        <path d="M44 64 H76 L60 94 Z" fill="#D97706"/>
        <circle cx="52" cy="54" r="13" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.5"/>
        <circle cx="68" cy="54" r="13" fill="${accent}"/>
        <circle cx="60" cy="40" r="13" fill="#F472B6"/>
        <circle cx="60" cy="25" r="4" fill="#DC2626"/>
      `;
    case 'brownie':
      return `
        <ellipse cx="60" cy="74" rx="36" ry="12" fill="#374151"/>
        <rect x="38" y="54" width="44" height="20" rx="4" fill="#78350F"/>
        <circle cx="60" cy="46" r="13" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.5"/>
        <path d="M50 42 Q60 52 70 42" stroke="#451A03" stroke-width="3" fill="none" stroke-linecap="round"/>
      `;
    case 'curry':
      return `
        <path d="M30 56 H90 C88 82, 32 82, 30 56 Z" fill="#FFFFFF" stroke="${accent}" stroke-width="2.5"/>
        <ellipse cx="60" cy="56" rx="30" ry="9" fill="${accent}"/>
        <circle cx="52" cy="55" r="4" fill="#FDE68A"/>
        <circle cx="66" cy="57" r="4" fill="#FDE68A"/>
        <circle cx="58" cy="52" r="3" fill="#16A34A"/>
      `;
    case 'bowl':
    default:
      return `
        <path d="M30 56 H90 C88 82, 32 82, 30 56 Z" fill="#FFFFFF" stroke="${accent}" stroke-width="2.5"/>
        <ellipse cx="60" cy="56" rx="28" ry="8" fill="#FACC15"/>
        <circle cx="50" cy="55" r="3" fill="#B45309"/>
        <circle cx="63" cy="57" r="3" fill="#16A34A"/>
        <circle cx="70" cy="54" r="2.5" fill="#DC2626"/>
      `;
  }
}

export function getFoodThumbnailUrl(item) {
  const key = `${item?.id || 'food'}-${item?.thumbnailKey || 'bowl'}`;
  if (FOOD_THUMB_CACHE.has(key)) return FOOD_THUMB_CACHE.get(key);

  const theme = THUMB_THEMES[item?.thumbnailKey] || THUMB_THEMES.bowl;
  const shapeMarkup = renderDishSvgShape(theme.shape, theme.accent);

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${theme.bg1}"/>
        <stop offset="100%" stop-color="${theme.bg2}"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" rx="20" fill="url(#g)"/>
    ${shapeMarkup}
  </svg>`;

  const uri = encodeSvg(svg);
  FOOD_THUMB_CACHE.set(key, uri);
  return uri;
}
