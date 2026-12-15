// Favorites page: open a figure, remove it, or move it to the cart.
import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { CartContext } from "../Context/CartContext";
import { FavoriteContext } from "../Context/FavoriteContext";
import "./FavoritesPage.css";

const formatPrice = (value) => `$${new Intl.NumberFormat("en-US").format(value)}`;

export default function FavoritesPage() {
    const { favorites, removeFromFavorites } = useContext(FavoriteContext);
    const { addToCart } = useContext(CartContext);
    const [addedFigureId, setAddedFigureId] = useState(null);
    const feedbackTimer = useRef(null);

    useEffect(() => () => window.clearTimeout(feedbackTimer.current), []);
    useEffect(() => {
        const previousTitle = document.title;
        document.title = "Favorites — FIGURA";
        return () => {
            document.title = previousTitle;
        };
    }, []);

    const handleAddToCart = (figure) => {
        addToCart(figure);
        setAddedFigureId(figure.id);
        window.clearTimeout(feedbackTimer.current);
        feedbackTimer.current = window.setTimeout(() => setAddedFigureId(null), 1600);
    };

    return (
        <section className="favorites-page">
            <p className="favorites-page__eyebrow">FIGURA · SAVED</p>
            <h1>Favorites</h1>
            <p className="favorites-page__intro">
                Your saved figures are all here. Add one to the cart whenever you are ready.
            </p>

            {favorites.length === 0 ? (
                <div className="favorites-page__empty">
                    <span aria-hidden="true">♡</span>
                    <h2>Nothing saved yet</h2>
                    <Link to="/#stage">Browse the collection</Link>
                </div>
            ) : (
                <div className="favorites-page__grid">
                    {favorites.map((figure) => {
                        const added = addedFigureId === figure.id;
                        return (
                            <article
                                className="favorite-card"
                                key={figure.id}
                                style={{ "--favorite-accent": figure.highlightColor }}
                            >
                                <span className="favorite-card__mark" aria-hidden="true">♡</span>
                                <p className="favorite-card__eyebrow">In your selection</p>
                                <Link className="favorite-card__title" to={`/figures/${figure.id}`}>
                                    <h2>{figure.name}</h2>
                                    <span>{figure.description}</span>
                                </Link>
                                <div className="favorite-card__bottom">
                                    <strong>{formatPrice(figure.price)}</strong>
                                    <div className="favorite-card__actions">
                                        <button
                                            className="favorite-card__remove"
                                            type="button"
                                            onClick={() => removeFromFavorites(figure.id)}
                                        >
                                            Remove
                                        </button>
                                        <button
                                            className="favorite-card__buy"
                                            type="button"
                                            onClick={() => handleAddToCart(figure)}
                                        >
                                            {added ? "In cart ✓" : "Add to cart →"}
                                        </button>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
}
