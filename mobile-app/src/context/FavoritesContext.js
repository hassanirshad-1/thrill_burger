import React, { createContext, useContext, useState, useCallback } from 'react';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = useCallback((item) => {
    setFavorites((prev) => {
      if (prev.some((f) => f.id === item.id)) return prev;
      return [...prev, { ...item, favoritedAt: new Date().toISOString() }];
    });
  }, []);

  const removeFavorite = useCallback((itemId) => {
    setFavorites((prev) => prev.filter((f) => f.id !== itemId));
  }, []);

  const isFavorite = useCallback(
    (itemId) => favorites.some((f) => f.id === itemId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (item) => {
      if (favorites.some((f) => f.id === item.id)) {
        removeFavorite(item.id);
      } else {
        addFavorite(item);
      }
    },
    [favorites, addFavorite, removeFavorite]
  );

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        toggleFavorite,
        favoritesCount: favorites.length,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
