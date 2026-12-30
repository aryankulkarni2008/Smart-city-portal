import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
import {
  INITIAL_PROPERTIES,
  MAHARERA_AGENTS,
  BUILDERS_SERVICES,
  PROPERTY_CATEGORIES,
} from "../data/ahilyanagarPropertyData";
import {
  STORAGE_PROPERTIES_KEY,
  persistPropertiesToLocalStorage,
  saveCustomPropertiesToIDB,
  loadCustomPropertiesFromIDB,
  getCustomIdsFromLocalStorage,
} from "../utils/propertyStorage";

const STORAGE_SAVED_KEY = "ahilyanagar_smart_city_saved_ids_v1";

const PropertyContext = createContext(null);

function mergeSeedProperties(savedList) {
  if (!Array.isArray(savedList) || savedList.length === 0) {
    return INITIAL_PROPERTIES;
  }

  const seedById = new Map(INITIAL_PROPERTIES.map((item) => [item.id, item]));
  const existingIds = new Set();

  // Preserve custom user listings and valid cached entries while refreshing incomplete seed data.
  const merged = savedList.map((item) => {
    existingIds.add(item.id);
    const seedMatch = seedById.get(item.id);
    if (seedMatch && (!item.locality || item.locality === "Not provided" || item.priceAmount === null)) {
      return seedMatch;
    }
    return item;
  });

  const missingSeeds = INITIAL_PROPERTIES.filter((seed) => !existingIds.has(seed.id));
  return [...merged, ...missingSeeds];
}

function mergeHydratedCustomProperties(currentList, idbCustomList) {
  if (!Array.isArray(idbCustomList) || idbCustomList.length === 0) {
    return currentList;
  }
  const idbById = new Map(idbCustomList.map((item) => [item.id, item]));
  const seenIds = new Set();

  const updated = currentList.map((item) => {
    seenIds.add(item.id);
    const idbMatch = idbById.get(item.id);
    if (!idbMatch) return item;
    const hasBetterImages =
      (!item.image && idbMatch.image) ||
      ((idbMatch.gallery?.length || 0) > (item.gallery?.length || 0));
    return hasBetterImages ? { ...item, ...idbMatch } : item;
  });

  const missingCustom = idbCustomList.filter((item) => !seenIds.has(item.id));
  return missingCustom.length > 0 ? [...missingCustom, ...updated] : updated;
}

export function PropertyProvider({ children }) {
  const [properties, setProperties] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROPERTIES_KEY);
      return saved ? mergeSeedProperties(JSON.parse(saved)) : INITIAL_PROPERTIES;
    } catch {
      return INITIAL_PROPERTIES;
    }
  });

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SAVED_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedItem, setSelectedItem] = useState(null);
  const [addModalCategory, setAddModalCategory] = useState(null); // string categoryId | "choose" | null
  const [savedModalOpen, setSavedModalOpen] = useState(false);
  const [recentAddedNotice, setRecentAddedNotice] = useState(null);

  useEffect(() => {
    const hasPersistedData =
      localStorage.getItem(STORAGE_PROPERTIES_KEY) !== null ||
      getCustomIdsFromLocalStorage().length > 0;
    if (!hasPersistedData) return;

    let cancelled = false;
    loadCustomPropertiesFromIDB().then((idbCustom) => {
      if (cancelled || !idbCustom.length) return;
      setProperties((prev) => mergeHydratedCustomProperties(prev, idbCustom));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    persistPropertiesToLocalStorage(properties);
    const customProps = properties.filter((p) => String(p.id || "").startsWith("custom-"));
    saveCustomPropertiesToIDB(customProps);
  }, [properties]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  const countsByCategory = useMemo(() => {
    const map = {};
    PROPERTY_CATEGORIES.forEach((c) => {
      map[c.id] = 0;
    });
    properties.forEach((p) => {
      map[p.categoryId] = (map[p.categoryId] || 0) + 1;
    });
    map["maharera-agents"] = MAHARERA_AGENTS.length;
    map["builders-construction"] = BUILDERS_SERVICES.length;
    return map;
  }, [properties]);

  const addProperty = useCallback((newProp) => {
    setProperties((prev) => {
      const next = [newProp, ...prev];
      persistPropertiesToLocalStorage(next);
      const customProps = next.filter((p) => String(p.id || "").startsWith("custom-"));
      saveCustomPropertiesToIDB(customProps);
      return next;
    });
    setRecentAddedNotice({
      propertyId: newProp.id,
      propertyName: newProp.name,
      categoryId: newProp.categoryId,
      createdAt: Date.now(),
    });
  }, []);

  const clearRecentAddedNotice = useCallback(() => {
    setRecentAddedNotice(null);
  }, []);

  const toggleSave = (id) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const value = {
    properties,
    agents: MAHARERA_AGENTS,
    builders: BUILDERS_SERVICES,
    savedIds,
    countsByCategory,
    addProperty,
    toggleSave,
    selectedItem,
    setSelectedItem,
    addModalCategory,
    setAddModalCategory,
    savedModalOpen,
    setSavedModalOpen,
    recentAddedNotice,
    clearRecentAddedNotice,
  };

  return <PropertyContext.Provider value={value}>{children}</PropertyContext.Provider>;
}

export function usePropertyData() {
  const ctx = useContext(PropertyContext);
  if (!ctx) {
    throw new Error("usePropertyData must be used within a PropertyProvider");
  }
  return ctx;
}
