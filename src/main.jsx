// Entry point: global styles, router, and shared state providers.
import "@fontsource-variable/unbounded";
import "@fontsource-variable/manrope";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import { CartProvider } from "./components/Context/CartContext";
import { FavoriteProvider } from "./components/Context/FavoriteContext";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <FavoriteProvider>
                <CartProvider>
                    <App />
                </CartProvider>
            </FavoriteProvider>
        </BrowserRouter>
    </StrictMode>
);
