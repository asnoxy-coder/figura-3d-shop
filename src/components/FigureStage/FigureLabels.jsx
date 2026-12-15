// Accessible product links aligned with their models in the 3D row.
import "./FigureStage.css";
import { Link } from "react-router";

export default function FigureLabels({ items }) {
    return (
        <ul className="figure-labels" style={{ "--columns": items.length }}>
            {items.map((figure) => (
                <li key={figure.id} style={{ "--figure-glow": figure.highlightColor }}>
                    <Link className="figure-labels__link" to={`/figures/${figure.id}`}>
                        {figure.name}
                    </Link>
                    <span className="description">{figure.description}</span>
                </li>
            ))}
        </ul>
    );
}
