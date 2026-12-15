// Site header: navigation, favorites count, and the slide-out cart.
import { useCallback, useContext, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { FavoriteContext } from "../Context/FavoriteContext";
import { CartContext } from "../Context/CartContext";
import "./Header.css";

const formatPrice = (value) => `$${new Intl.NumberFormat("en-US").format(value)}`;

// While open, the cart locks page scrolling and closes on Escape or route change.
function Header() {
    const { favorites } = useContext(FavoriteContext);
    const { cart, cartCount, cartTotal, changeQuantity, removeFromCart } = useContext(CartContext);
    const [cartOpenPath, setCartOpenPath] = useState(null);
    const location = useLocation();
    const isCartOpen = cartOpenPath === location.pathname;
    const closeCart = useCallback(() => setCartOpenPath(null), []);

    useEffect(() => {
        if (!isCartOpen) return undefined;

        const previousOverflow = document.body.style.overflow;
        const handleKeyDown = (event) => {
            if (event.key === "Escape") closeCart();
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [closeCart, isCartOpen]);

    return (
        <header className="header">
            <div className="header__logo">
                <NavLink to="/">FIGURA</NavLink>
            </div>
            <nav className="header__nav" aria-label="Main navigation">
                <NavLink to="/#stage">Catalog</NavLink>
                <NavLink to="/#stage">Collections</NavLink>
                <NavLink to="/#delivery">Delivery</NavLink>
                <NavLink to="/#contacts">Contacts</NavLink>
                <NavLink to="/favorites">Favorites ({favorites.length})</NavLink>
            </nav>
            <div className="header__cart">
                <button
                    type="button"
                    aria-label={`Cart: ${cartCount} items`}
                    aria-expanded={isCartOpen}
                    aria-controls="cart-drawer"
                    onClick={() => setCartOpenPath(isCartOpen ? null : location.pathname)}
                >
                    <svg className="icon" aria-hidden="true">
                        <use href="/icons.svg#cart"></use>
                    </svg>
                    {cartCount > 0 && <span className="header__badge">{cartCount}</span>}
                    <span className="visually-hidden">{cartCount} items</span>
                </button>
            </div>

            {isCartOpen && (
                <div className="cart-overlay" onClick={closeCart}>
                    <aside
                        className="cart-drawer"
                        id="cart-drawer"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cart-drawer-title"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="cart-drawer__heading">
                            <div>
                                <p className="cart-drawer__eyebrow">FIGURA · SHOPPING</p>
                                <h2 id="cart-drawer-title">Cart</h2>
                            </div>
                            <button
                                className="cart-drawer__close"
                                type="button"
                                aria-label="Close cart"
                                onClick={closeCart}
                            >
                                ×
                            </button>
                        </div>

                        {cart.length === 0 ? (
                            <div className="cart-drawer__empty">
                                <span aria-hidden="true">○</span>
                                <p>Your cart is empty.</p>
                                <Link to="/#stage" onClick={closeCart}>
                                    Choose a figure
                                </Link>
                            </div>
                        ) : (
                            <>
                                <ul className="cart-drawer__items">
                                    {cart.map((figure) => (
                                        <li className="cart-drawer__item" key={figure.id}>
                                            <div className="cart-drawer__item-info">
                                                <Link to={`/figures/${figure.id}`}>{figure.name}</Link>
                                                <span>{formatPrice(figure.price)}</span>
                                            </div>
                                            <div className="cart-drawer__item-controls">
                                                <div className="cart-drawer__quantity">
                                                    <button
                                                        type="button"
                                                        aria-label={`Decrease quantity of ${figure.name}`}
                                                        onClick={() => changeQuantity(figure.id, -1)}
                                                    >
                                                        −
                                                    </button>
                                                    <span>{figure.quantity}</span>
                                                    <button
                                                        type="button"
                                                        aria-label={`Increase quantity of ${figure.name}`}
                                                        onClick={() => changeQuantity(figure.id, 1)}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                                <button
                                                    className="cart-drawer__remove"
                                                    type="button"
                                                    onClick={() => removeFromCart(figure.id)}
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                <div className="cart-drawer__total">
                                    <span>Total</span>
                                    <strong>{formatPrice(cartTotal)}</strong>
                                </div>
                                <p className="cart-drawer__note">
                                    Adding items to the cart does not place an order or start a payment.
                                </p>
                            </>
                        )}
                    </aside>
                </div>
            )}
        </header>
    );
}

export default Header;
