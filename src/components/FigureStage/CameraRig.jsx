// Frames each row so model centers stay aligned with the HTML labels.
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import useSceneLayout from "../../hooks/useSceneLayout";

export default function CameraRig() {
    const camera = useThree((s) => s.camera);
    const { distance, lookAtY } = useSceneLayout();

    useEffect(() => {
        camera.position.set(0, lookAtY, distance);
        camera.lookAt(0, lookAtY, 0);
        camera.updateProjectionMatrix();
    }, [camera, distance, lookAtY]);

    return null;
}
