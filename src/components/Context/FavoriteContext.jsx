// Shared favorites state that persists between visits.
import { createContext, useEffect, useState } from "react";

export const FavoriteContext = createContext(null);

// Loads favorites from localStorage on start and saves every change.
export function FavoriteProvider({ children }) {
    const [favorites, setFavorites] = useState(() => {
        try {
            const savedFavorites = JSON.parse(localStorage.getItem("favorites"));
            return Array.isArray(savedFavorites) ? savedFavorites : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const addToFavorites = (figure) => {
        setFavorites((items) =>
            items.some((item) => item.id === figure.id) ? items : [...items, figure]
        );
    };

    const removeFromFavorites = (figureId) => {
        setFavorites((items) => items.filter((figure) => figure.id !== figureId));
    };

    const isFavorite = (figureId) =>
        favorites.some((figure) => figure.id === figureId);

    return (
        <FavoriteContext.Provider
            value={{ favorites, setFavorites, addToFavorites, removeFromFavorites, isFavorite }}
        >
            {children}
        </FavoriteContext.Provider>
    );
}
