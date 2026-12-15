// Product page: 3D viewer, favorites toggle, price, and add to cart.
import { useContext, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Link, useParams } from "react-router";
import { FavoriteContext } from "../Context/FavoriteContext";
import { CartContext } from "../Context/CartContext";
import { fov } from "../../config/scene";
import figures from "../../data/figures";
import FigureScene from "../FigureStage/FigureScene";
import "./FigurePage.css";

const usd = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
});

export default function FigurePage() {
    const { figureId } = useParams();
    const figure = figures.find((item) => item.id === figureId);
    const { isFavorite, addToFavorites, removeFromFavorites } = useContext(FavoriteContext);
    const { addToCart } = useContext(CartContext);
    const [isAdded, setIsAdded] = useState(false);
    const feedbackTimer = useRef(null);

    useEffect(() => () => window.clearTimeout(feedbackTimer.current), []);
    useEffect(() => {
        if (!figure) return;
        const previousTitle = document.title;
        document.title = `${figure.name} — FIGURA`;
        return () => {
            document.title = previousTitle;
        };
    }, [figure]);

    if (!figure) {
        return (
            <section className="figure-page figure-page--missing">
                <h1>Figure not found</h1>
                <Link className="figure-page__back" to="/#stage">Back to the collection</Link>
            </section>
        );
    }

    const favorite = isFavorite(figure.id);
    const price = usd.format(figure.price);

    const handleFavorite = () => {
        if (favorite) {
            removeFromFavorites(figure.id);
        } else {
            addToFavorites(figure);
        }
    };

    const handleAddToCart = () => {
        addToCart(figure);
        setIsAdded(true);
        window.clearTimeout(feedbackTimer.current);
        feedbackTimer.current = window.setTimeout(() => setIsAdded(false), 1800);
    };

    return (
        <section className="figure-page">
            <Link className="figure-page__back" to="/#stage">
                <span aria-hidden="true">←</span> Back to collection
            </Link>

            <div className="figure-page__layout">
                <div className="figure-page__visual">
                    <Canvas
                        dpr={[1, 1.25]}
                        camera={{ fov }}
                        gl={{ antialias: false, powerPreference: "low-power" }}
                    >
                        <FigureScene items={[figure]} scaleFactor={1.5} />
                    </Canvas>
                </div>

                <div className="figure-page__details">
                    <p className="figure-page__eyebrow">First collection</p>
                    <h1>{figure.name}</h1>
                    <p className="figure-page__description">{figure.description}</p>
                    <p className="figure-page__price">{price}</p>

                    <p className="figure-page__hint">
                        Drag the figure to rotate it around the Y axis.
                    </p>

                    <div className="figure-page__actions">
                        <button
                            className={`figure-page__favorite${favorite ? " is-active" : ""}`}
                            type="button"
                            onClick={handleFavorite}
                            aria-pressed={favorite}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                            </svg>
                            {favorite ? "In favorites" : "Add to favorites"}
                        </button>
                        <button
                            className={`figure-page__buy${isAdded ? " is-added" : ""}`}
                            type="button"
                            onClick={handleAddToCart}
                        >
                            {isAdded ? "Added to cart" : "Add to cart"}
                            <span aria-hidden="true">{isAdded ? "✓" : "→"}</span>
                        </button>
                    </div>
                    <p className="figure-page__confirmation" aria-live="polite">
                        {isAdded ? `${figure.name} was added to the cart.` : ""}
                    </p>
                </div>
            </div>
        </section>
    );
}
