import { useAuth } from "./AuthContext";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "oripio_favorites";
const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const owner = user ? (user.isGuest ? "guest" : user.id) : null;
  const [store, setStore] = useState({ owner: null, items: {} });
  const favorites = store.owner === owner ? store.items : {};
  const loaded = store.owner === owner;

  useEffect(() => {
    if (!owner) return;
    let active = true;
    (async () => {
      const read = async (k) => {
        try { return JSON.parse(await AsyncStorage.getItem(k)) || {}; } catch { return {}; }
      };
      const key = `${STORAGE_KEY}_${owner}`;
      let items = await read(key);
      if (owner !== "guest") {
        items = { ...(await read(`${STORAGE_KEY}_guest`)), ...items };
        await AsyncStorage.setItem(key, JSON.stringify(items));
        await AsyncStorage.removeItem(`${STORAGE_KEY}_guest`);
      }
      if (active) setStore({ owner, items });
    })();
    return () => { active = false; };
  }, [owner]);

  const isFavorite = useCallback((id) => !!favorites[id], [favorites]);

  const toggleFavorite = useCallback((item) => {
    setStore((prev) => {
      if (prev.owner !== owner) return prev;
      const items = { ...prev.items };
      if (items[item.id]) delete items[item.id];
      else items[item.id] = item;
      AsyncStorage.setItem(`${STORAGE_KEY}_${owner}`, JSON.stringify(items)).catch(() => {});
      return { owner, items };
    });
  }, [owner]);

  const value = useMemo(
    () => ({
      favorites: Object.values(favorites),
      loaded,
      isFavorite,
      toggleFavorite,
    }),
    [favorites, loaded, isFavorite, toggleFavorite]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
