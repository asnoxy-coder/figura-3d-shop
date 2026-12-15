// Shows model-loading progress over the 3D gallery.
import { useProgress } from "@react-three/drei";
import "./Loader.css";

export default function Loader() {
    const { active, progress } = useProgress();

    if (!active) return null;

    return (
        <div className="loader" role="status" aria-live="polite">
            <p>Loading collection: {Math.round(progress)}%</p>
            <div className="loader-bar">
                <div className="loader-progress" style={{ width: `${progress}%` }}></div>
            </div>
        </div>
    );
}
