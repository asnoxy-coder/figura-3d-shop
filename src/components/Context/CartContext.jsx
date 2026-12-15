// Cart state with total item count and price.
import { createContext, useEffect, useMemo, useState } from "react";

export const CartContext = createContext(null);

// Restores the cart from localStorage and saves it after every change.
export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = JSON.parse(localStorage.getItem("cart"));
            return Array.isArray(savedCart) ? savedCart : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (figure) => {
        setCart((items) => {
            const existing = items.find((item) => item.id === figure.id);
            if (existing) {
                return items.map((item) =>
                    item.id === figure.id
                        ? { ...item, quantity: (Number(item.quantity) || 1) + 1 }
                        : item
                );
            }
            return [...items, { ...figure, quantity: 1 }];
        });
    };

    const removeFromCart = (figureId) => {
        setCart((items) => items.filter((item) => item.id !== figureId));
    };

    const changeQuantity = (figureId, change) => {
        setCart((items) =>
            items
                .map((item) =>
                    item.id === figureId
                        ? { ...item, quantity: (Number(item.quantity) || 1) + change }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const { cartCount, cartTotal } = useMemo(
        () => cart.reduce(
            (total, item) => ({
                cartCount: total.cartCount + (Number(item.quantity) || 0),
                cartTotal: total.cartTotal + item.price * (Number(item.quantity) || 0),
            }),
            { cartCount: 0, cartTotal: 0 }
        ),
        [cart]
    );

    return (
        <CartContext.Provider value={{ cart, cartCount, cartTotal, addToCart, removeFromCart, changeQuantity }}>
            {children}
        </CartContext.Provider>
    );
}
