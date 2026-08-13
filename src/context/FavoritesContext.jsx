import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "mdh-favorites";
const FavoritesContext = createContext(null);

function readStoredFavorites() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// FavoritesProvider — a small, genuinely reusable pattern: lets a visitor
// save any room/exterior style/gallery shot across the whole site (persisted
// in localStorage, so it survives a reload), and shows a Bootstrap Toast
// confirmation each time. This is the same shape most real-estate, rental
// and interior-design listing sites use for "shortlisting" a property —
// not just a portfolio flourish.
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(readStoredFavorites);
  const [toast, setToast] = useState(null); // { message } | null

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = useCallback(
    (id) => favorites.some((item) => item.id === id),
    [favorites]
  );

  const toggleFavorite = useCallback((item) => {
    setFavorites((prev) => {
      const exists = prev.some((entry) => entry.id === item.id);
      if (exists) {
        setToast({ message: `Removed "${item.title}" from favorites` });
        return prev.filter((entry) => entry.id !== item.id);
      }
      setToast({ message: `Saved "${item.title}" to favorites` });
      return [...prev, item];
    });
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  const value = useMemo(
    () => ({ favorites, isFavorite, toggleFavorite, toast, clearToast, count: favorites.length }),
    [favorites, isFavorite, toggleFavorite, toast, clearToast]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used inside a FavoritesProvider");
  return ctx;
}
