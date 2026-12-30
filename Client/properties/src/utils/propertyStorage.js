const STORAGE_PROPERTIES_KEY = "ahilyanagar_smart_city_properties_v1";
const STORAGE_CUSTOM_IDS_KEY = "ahilyanagar_smart_city_custom_ids_v1";
const IDB_NAME = "ahilyanagar_smart_city_property_db";
const IDB_VERSION = 1;
const IDB_STORE = "custom_properties";

export const ALLOWED_IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];
export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_PROPERTY_IMAGES = 6;
const MAX_IMAGE_DIMENSION = 1280;
const OPTIMIZE_THRESHOLD_BYTES = 160 * 1024;

export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function isSupportedImageFile(file) {
  if (!file) return false;
  const mime = (file.type || "").toLowerCase();
  const name = (file.name || "").toLowerCase();
  const extMatch = /\.(jpe?g|png|webp)$/i.test(name);
  if (mime) {
    return ALLOWED_IMAGE_MIME_TYPES.has(mime) && (extMatch || !name.includes("."));
  }
  return extMatch;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error(`Unable to read "${file.name}".`));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Image decode failed"));
    img.src = src;
  });
}

/**
 * Resize and compress oversized property photos into compact permanent Data URLs
 * so uploaded images persist reliably across refreshes in browser storage.
 */
async function optimizeImageToDataUrl(file) {
  const rawDataUrl = await readFileAsDataUrl(file);
  if (typeof document === "undefined") {
    return rawDataUrl;
  }

  try {
    const img = await loadImageElement(rawDataUrl);
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    if (!width || !height) return rawDataUrl;

    const needsResize = width > MAX_IMAGE_DIMENSION || height > MAX_IMAGE_DIMENSION;
    const needsCompression = file.size > OPTIMIZE_THRESHOLD_BYTES;
    if (!needsResize && !needsCompression) {
      return rawDataUrl;
    }

    const scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(width, height));
    const targetWidth = Math.max(1, Math.round(width * scale));
    const targetHeight = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return rawDataUrl;

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    const isPngOrWebp =
      (file.type || "").toLowerCase() === "image/png" ||
      (file.type || "").toLowerCase() === "image/webp";
    const targetMime = isPngOrWebp ? "image/webp" : "image/jpeg";
    const optimized = canvas.toDataURL(targetMime, 0.82);

    if (optimized && optimized.startsWith("data:image/") && optimized.length < rawDataUrl.length) {
      return optimized;
    }
    return rawDataUrl;
  } catch {
    return rawDataUrl;
  }
}

export async function processPropertyImageFiles(fileList, existingCount = 0) {
  const files = Array.from(fileList || []);
  const accepted = [];
  const errors = [];

  if (!files.length) {
    return { accepted, errors };
  }

  const remainingSlots = Math.max(0, MAX_PROPERTY_IMAGES - existingCount);
  if (remainingSlots === 0) {
    errors.push(`You can upload up to ${MAX_PROPERTY_IMAGES} images per property.`);
    return { accepted, errors };
  }

  const validFiles = [];
  for (const file of files) {
    if (!isSupportedImageFile(file)) {
      errors.push(
        `"${file.name}": Unsupported file type. Please select JPG, JPEG, PNG, or WEBP images.`
      );
      continue;
    }
    if (file.size <= 0) {
      errors.push(`"${file.name}": Image file appears empty.`);
      continue;
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      errors.push(
        `"${file.name}": File is too large (${formatFileSize(file.size)}). Maximum allowed size is 5 MB per image.`
      );
      continue;
    }
    if (validFiles.length >= remainingSlots) {
      errors.push(
        `Maximum ${MAX_PROPERTY_IMAGES} images allowed per property. Extra files were skipped.`
      );
      break;
    }
    validFiles.push(file);
  }

  for (const file of validFiles) {
    try {
      const dataUrl = await optimizeImageToDataUrl(file);
      accepted.push({
        id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        sizeLabel: formatFileSize(file.size),
        dataUrl,
      });
    } catch {
      errors.push(`"${file.name}": Could not process this image file.`);
    }
  }

  return { accepted, errors };
}

function openPropertiesDb() {
  if (typeof indexedDB === "undefined") {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(IDB_NAME, IDB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveCustomPropertiesToIDB(customList) {
  const db = await openPropertiesDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, "readwrite");
      const store = tx.objectStore(IDB_STORE);
      store.clear();
      customList.forEach((item) => {
        store.put(item);
      });
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function loadCustomPropertiesFromIDB() {
  const db = await openPropertiesDb();
  if (!db) return [];
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, "readonly");
      const store = tx.objectStore(IDB_STORE);
      const req = store.getAll();
      req.onsuccess = () => {
        db.close();
        resolve(Array.isArray(req.result) ? req.result : []);
      };
      req.onerror = () => {
        db.close();
        resolve([]);
      };
    } catch {
      db.close();
      resolve([]);
    }
  });
}

export function getCustomIdsFromLocalStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_IDS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistPropertiesToLocalStorage(propertiesList) {
  const customProps = propertiesList.filter((p) => String(p.id || "").startsWith("custom-"));
  const customIds = customProps.map((p) => p.id);

  try {
    localStorage.setItem(STORAGE_CUSTOM_IDS_KEY, JSON.stringify(customIds));
  } catch {
    // Ignore custom ID manifest error
  }

  try {
    localStorage.setItem(STORAGE_PROPERTIES_KEY, JSON.stringify(propertiesList));
    return true;
  } catch {
    // Quota fallback: keep primary image + metadata in localStorage while full gallery stays in IndexedDB.
    try {
      const compactList = propertiesList.map((p) => {
        if (!String(p.id || "").startsWith("custom-")) return p;
        return {
          ...p,
          gallery: p.image ? [p.image] : [],
        };
      });
      localStorage.setItem(STORAGE_PROPERTIES_KEY, JSON.stringify(compactList));
      return true;
    } catch {
      // Last-resort fallback: keep seed entries in localStorage while custom properties hydrate from IndexedDB.
      try {
        const compactCustomStripped = propertiesList.map((p) => {
          if (!String(p.id || "").startsWith("custom-")) return p;
          return {
            ...p,
            image: "",
            gallery: [],
          };
        });
        localStorage.setItem(STORAGE_PROPERTIES_KEY, JSON.stringify(compactCustomStripped));
      } catch {
        // Ignore storage quota errors
      }
      return false;
    }
  }
}

export { STORAGE_PROPERTIES_KEY };
