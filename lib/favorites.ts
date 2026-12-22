"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "gymon_favorite_gyms";
const FAVORITES_EVENT = "gymon:favorites-changed";

interface FavoriteEntry {
  keys: string[];
}

const normalizeKeys = (rawKeys: Array<string | undefined | null>): string[] => {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const key of rawKeys) {
    if (typeof key !== "string") continue;
    const trimmed = key.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    result.push(trimmed);
  }

  return result;
};

const readStoredFavorites = (): FavoriteEntry[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((entry) => entry && Array.isArray(entry.keys))
      .map((entry) => ({ keys: normalizeKeys(entry.keys) }))
      .filter((entry) => entry.keys.length > 0);
  } catch {
    return [];
  }
};

const writeStoredFavorites = (entries: FavoriteEntry[]) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    window.dispatchEvent(new CustomEvent(FAVORITES_EVENT, { detail: entries }));
  } catch {
    // Ignore storage quota or privacy mode write errors
  }
};

export function useFavorites() {
  const [entries, setEntries] = useState<FavoriteEntry[]>([]);

  useEffect(() => {
    setEntries(readStoredFavorites());

    const handleCustomSync = (event: Event) => {
      const customEvent = event as CustomEvent<FavoriteEntry[]>;
      if (Array.isArray(customEvent.detail)) {
        setEntries(customEvent.detail);
      } else {
        setEntries(readStoredFavorites());
      }
    };

    const handleStorageSync = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setEntries(readStoredFavorites());
      }
    };

    window.addEventListener(FAVORITES_EVENT, handleCustomSync);
    window.addEventListener("storage", handleStorageSync);

    return () => {
      window.removeEventListener(FAVORITES_EVENT, handleCustomSync);
      window.removeEventListener("storage", handleStorageSync);
    };
  }, []);

  const isFavorite = useCallback(
    (...rawKeys: Array<string | undefined | null>): boolean => {
      const targetKeys = normalizeKeys(rawKeys);
      if (targetKeys.length === 0) return false;
      return entries.some((entry) =>
        entry.keys.some((storedKey) => targetKeys.includes(storedKey))
      );
    },
    [entries]
  );

  const toggleFavorite = useCallback((...rawKeys: Array<string | undefined | null>) => {
    const targetKeys = normalizeKeys(rawKeys);
    if (targetKeys.length === 0) return;

    const current = readStoredFavorites();
    const exists = current.some((entry) =>
      entry.keys.some((storedKey) => targetKeys.includes(storedKey))
    );

    const next = exists
      ? current.filter(
          (entry) => !entry.keys.some((storedKey) => targetKeys.includes(storedKey))
        )
      : [...current, { keys: targetKeys }];

    setEntries(next);
    writeStoredFavorites(next);
  }, []);

  return {
    isFavorite,
    toggleFavorite,
    favoriteCount: entries.length,
  };
}
