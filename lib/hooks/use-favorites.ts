"use client";

import { useCallback } from "react";
import { useLocalStorage } from "./use-local-storage";

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<string[]>("smosip-favorites", []);

  const isFavorite = useCallback((slug: string) => favorites.includes(slug), [favorites]);

  const toggleFavorite = useCallback(
    (slug: string) => {
      let added = true;
      setFavorites((prev) => {
        if (prev.includes(slug)) {
          added = false;
          return prev.filter((s) => s !== slug);
        }
        return [...prev, slug];
      });
      return added;
    },
    [setFavorites],
  );

  return { favorites, isFavorite, toggleFavorite };
}
