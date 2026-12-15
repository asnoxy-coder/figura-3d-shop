// App routes and the shared page shell with a common header.
import { Route, Routes } from "react-router";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import FigurePage from "./components/FigurePage/FigurePage";
import FavoritesPage from "./components/FigurePage/FavoritesPage";
import "./App.css";

function App() {
    return (
        <>
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<Hero />} />
                    <Route path="/figures/:figureId" element={<FigurePage />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                </Routes>
            </main>
        </>
    );
}

export default App;
