// Procedural studio lighting keeps metallic model highlights self-contained.
import { Environment, Lightformer } from "@react-three/drei";

export default function StudioLights() {
    return (
        <>
            <ambientLight intensity={0.3} />
            <directionalLight intensity={0.8} position={[5, 5, 5]} />
            <Environment>
                <Lightformer intensity={1} position={[0, 5, 0]} scale={[10, 10, 1]} />
                <Lightformer intensity={0.5} position={[-5, 0, 0]} scale={[1, 10, 1]} />
                <Lightformer intensity={0.5} position={[5, 0, 0]} scale={[1, 10, 1]} />
                <Lightformer intensity={0.7} position={[0, 0, -5]} scale={[10, 10, 1]} color="#E85735" />
            </Environment>
        </>
    );
}
