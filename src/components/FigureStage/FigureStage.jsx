// Builds responsive figure rows and mounts their WebGL canvases only in view.
import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useNavigate } from "react-router";
import FigureScene from "./FigureScene";
import FigureLabels from "./FigureLabels";
import Loader from "../Loader/Loader";
import figures from "../../data/figures";
import { fov, gridColumns } from "../../config/scene";
import "./FigureStage.css";

// Tracks whether a row is near the viewport so its Canvas mounts only when needed.
function useInView(margin = "0px") {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { rootMargin: margin }
        );
        io.observe(el);
        return () => io.disconnect();
    }, [margin]);

    return [ref, inView];
}

// Returns the number of gallery columns for the current window width.
function getGridColumns() {
    if (window.matchMedia("(max-width: 720px)").matches) return 2;
    if (window.matchMedia("(max-width: 1000px)").matches) return 3;
    return gridColumns;
}

// Keeps the column count in sync with media queries when the window is resized.
function useGridColumns() {
    const [columns, setColumns] = useState(getGridColumns);

    useEffect(() => {
        const narrow = window.matchMedia("(max-width: 720px)");
        const medium = window.matchMedia("(max-width: 1000px)");
        const update = () => setColumns(getGridColumns());

        narrow.addEventListener("change", update);
        medium.addEventListener("change", update);
        return () => {
            narrow.removeEventListener("change", update);
            medium.removeEventListener("change", update);
        };
    }, []);

    return columns;
}

// One row of models with labels; animation pauses on hover or focus.
function FigureRow({ items, columns, onFigureClick }) {
    const [ref, inView] = useInView();
    const [isPaused, setIsPaused] = useState(false);
    const canvasAspectRatio = `${items.length * (columns === 2 ? 4 : 3)} / ${columns === 2 ? 5 : 4}`;
    const figureGlows = items.map((figure, index) => {
        const center = ((index + 0.5) / items.length) * 100;
        const width = 75 / items.length;
        return `radial-gradient(ellipse ${width}% 42% at ${center}% 43%, color-mix(in srgb, ${figure.highlightColor} 10%, transparent), transparent 82%)`;
    }).join(", ");
    const floorGlows = items.map((figure, index) => {
        const center = ((index + 0.5) / items.length) * 100;
        const width = 60 / items.length;
        return `radial-gradient(ellipse ${width}% 22% at ${center}% calc(100% - var(--floor-offset)), color-mix(in srgb, ${figure.highlightColor} 12%, transparent), transparent 70%)`;
    }).join(", ");

    return (
        <div
            className="figure-stage__row"
            style={{
                "--figure-glow": items[0].highlightColor,
                "--figure-glows": figureGlows,
                "--figure-floor-glows": floorGlows,
            }}
            onPointerEnter={() => setIsPaused(true)}
            onPointerLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
        >
            {/* Deferring offscreen canvases saves GPU and model memory on long pages. */}
            <div className="figure-stage__canvas" ref={ref} style={{ aspectRatio: canvasAspectRatio }}>
                {inView && (
                    <Canvas
                        dpr={[1, 1.25]}
                        camera={{ fov }}
                        frameloop={isPaused ? "demand" : "always"}
                        gl={{ antialias: false, powerPreference: "low-power" }}
                    >
                        <FigureScene
                            items={items}
                            isPaused={isPaused}
                            onFigureClick={onFigureClick}
                        />
                    </Canvas>
                )}
            </div>
            <FigureLabels items={items} />
        </div>
    );
}

// Splits the catalog into responsive rows and opens a figure's page on click.
export default function FigureStage() {
    const columns = useGridColumns();
    const navigate = useNavigate();
    const openFigure = useCallback((figure) => navigate(`/figures/${figure.id}`), [navigate]);
    const rows = Array.from({ length: Math.ceil(figures.length / columns) }, (_, index) =>
        figures.slice(index * columns, (index + 1) * columns)
    );

    return (
        <div className="figure-stage" style={{ "--grid-columns": gridColumns }}>
            {rows.map((items) => (
                <FigureRow
                    key={items[0].id}
                    items={items}
                    columns={columns}
                    onFigureClick={openFigure}
                />
            ))}
            <Loader />
        </div>
    );
}
