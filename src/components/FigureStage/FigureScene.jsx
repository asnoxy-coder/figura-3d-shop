// Composes camera, lighting, models, and floor shadows inside one Canvas.
import { Suspense } from "react";
import { ContactShadows } from "@react-three/drei";
import { targetHeight } from "../../config/scene";
import useSceneLayout from "../../hooks/useSceneLayout";

import CameraRig from "./CameraRig";
import StudioLights from "./StudioLights";
import FigureModel from "./FigureModel";

// Props let the same scene be reused on the product page.
export default function FigureScene({ items, isPaused = false, onFigureClick, scaleFactor = 1 }) {
    const { visibleWidth, colWidth } = useSceneLayout(items.length);

    return (
        <>
            <CameraRig />
            <StudioLights />
            <Suspense fallback={null}>
                {items.map((figure, index) => (
                    <FigureModel
                        key={figure.id}
                        url={figure.url}
                        index={index}
                        columnsPerRow={items.length}
                        sizeFactor={(figure.scale ?? 1) * scaleFactor}
                        isPaused={isPaused}
                        onSelect={onFigureClick ? () => onFigureClick(figure) : undefined}
                    />
                ))}
            </Suspense>
            <ContactShadows
                position={[0, 0, 0]}
                width={visibleWidth}
                height={colWidth * 2}
                far={targetHeight}
                opacity={0.6}
                blur={2}
                frames={1}
                resolution={128}
            />
        </>
    );
}
