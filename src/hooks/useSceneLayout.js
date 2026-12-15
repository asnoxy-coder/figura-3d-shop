import { useThree } from "@react-three/fiber";
import { targetHeight, framing, floorMargin, fov } from "../config/scene";

export default function useSceneLayout(columnsPerRow = 1) {
    const size = useThree((state) => state.size);
    const aspect = size.width / size.height;

    const visibleHeight = targetHeight * framing;
    const visibleWidth = visibleHeight * aspect;
    const distance = visibleHeight / (2 * Math.tan((fov * Math.PI) / 360));
    const colWidth = visibleWidth / columnsPerRow;
    const lookAtY = visibleHeight / 2 - visibleHeight * floorMargin;

    return { visibleWidth, colWidth, distance, lookAtY };
}