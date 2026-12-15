// Loads, sizes, positions, and rotates one model; horizontal dragging only
// changes its Y rotation, while a stationary press opens its product page.
import { useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useLayoutEffect, useMemo, useEffect } from "react";
import * as THREE from "three";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { targetHeight, columnFill, rotationSpeed } from "../../config/scene";
import useSceneLayout from "../../hooks/useSceneLayout";

const cacheReleaseTimers = new Map();

export default function FigureModel({
    url,
    index,
    columnsPerRow,
    phase = 0,
    sizeFactor = 1,
    isPaused = false,
    onSelect,
}) {
    const { scene: original } = useGLTF(url);
    const onSelectRef = useRef(onSelect);
    const scene = useMemo(() => clone(original), [original]);
    const { colWidth } = useSceneLayout(columnsPerRow);
    const camera = useThree((state) => state.camera);
    const gl = useThree((state) => state.gl);
    const invalidate = useThree((state) => state.invalidate);

    const outerRef = useRef();
    const spinRef = useRef();
    const dragPointerId = useRef(null);
    const lastPointerX = useRef(0);
    const dragStart = useRef({ x: 0, y: 0 });
    const didDrag = useRef(false);
    const pointer = useMemo(() => new THREE.Vector2(), []);
    const raycaster = useMemo(() => new THREE.Raycaster(), []);

    const x = (index - (columnsPerRow - 1) / 2) * colWidth;

    useEffect(() => {
        onSelectRef.current = onSelect;
    }, [onSelect]);

    // Keep recently used models cached briefly to avoid reloading on quick navigation.
    useEffect(() => {
        const timer = cacheReleaseTimers.get(url);
        if (timer) {
            clearTimeout(timer);
            cacheReleaseTimers.delete(url);
        }

        return () => {
            const releaseTimer = setTimeout(() => {
                useGLTF.clear(url);
                cacheReleaseTimers.delete(url);
            }, 15000);
            cacheReleaseTimers.set(url, releaseTimer);
        };
    }, [url]);

    useLayoutEffect(() => {
        const outer = outerRef.current;
        const spin = spinRef.current;
        if (!outer || !spin) return;

        // Measure the unscaled model so each figure can be framed consistently.
        const savedRotation = spin.rotation.y;
        outer.scale.setScalar(1);
        spin.rotation.y = 0;
        scene.position.set(0, 0, 0);
        outer.updateWorldMatrix(true, true);

        const box = new THREE.Box3().setFromObject(spin, true);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const scale = Math.min(
            targetHeight / Math.max(size.y, 0.0001),
            (colWidth * columnFill) / Math.max(size.x, size.z, 0.0001)
        ) * sizeFactor;

        outer.scale.setScalar(scale);
        scene.position.set(
            -(center.x - outer.position.x),
            -box.min.y,
            -(center.z - outer.position.z)
        );
        spin.rotation.y = savedRotation;

    }, [scene, colWidth, url, sizeFactor]);

    useFrame((state, delta) => {
        if (spinRef.current && !isPaused && dragPointerId.current === null) {
            spinRef.current.rotation.y += delta * rotationSpeed;
        }
    });

    // Raycasting distinguishes presses on the model from empty-canvas gestures.
    useEffect(() => {
        const canvas = gl.domElement;

        const handlePointerDown = (event) => {
            if (event.button !== 0 || !spinRef.current) return;

            const bounds = canvas.getBoundingClientRect();
            pointer.set(
                ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
                -((event.clientY - bounds.top) / bounds.height) * 2 + 1
            );
            raycaster.setFromCamera(pointer, camera);
            if (raycaster.intersectObject(spinRef.current, true).length === 0) return;

            dragPointerId.current = event.pointerId;
            lastPointerX.current = event.clientX;
            dragStart.current = { x: event.clientX, y: event.clientY };
            didDrag.current = false;
            canvas.setPointerCapture(event.pointerId);
            canvas.style.cursor = "grabbing";
        };

        const handlePointerMove = (event) => {
            if (dragPointerId.current !== event.pointerId || !spinRef.current) return;

            if (
                Math.abs(event.clientX - dragStart.current.x) > 4 ||
                Math.abs(event.clientY - dragStart.current.y) > 4
            ) {
                didDrag.current = true;
            }
            spinRef.current.rotation.y += (event.clientX - lastPointerX.current) * 0.01;
            lastPointerX.current = event.clientX;
            invalidate();
        };

        const handlePointerEnd = (event, selectFigure) => {
            if (dragPointerId.current !== event.pointerId) return;

            dragPointerId.current = null;
            if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
            canvas.style.cursor = "grab";
            if (selectFigure && !didDrag.current) onSelectRef.current?.();
        };

        const handlePointerUp = (event) => handlePointerEnd(event, true);
        const handlePointerCancel = (event) => handlePointerEnd(event, false);

        canvas.addEventListener("pointerdown", handlePointerDown);
        canvas.addEventListener("pointermove", handlePointerMove);
        canvas.addEventListener("pointerup", handlePointerUp);
        canvas.addEventListener("pointercancel", handlePointerCancel);

        return () => {
            canvas.removeEventListener("pointerdown", handlePointerDown);
            canvas.removeEventListener("pointermove", handlePointerMove);
            canvas.removeEventListener("pointerup", handlePointerUp);
            canvas.removeEventListener("pointercancel", handlePointerCancel);
        };
    }, [camera, gl, invalidate, pointer, raycaster]);

    return (
        <group ref={outerRef} position={[x, 0, 0]}>
            <group ref={spinRef} rotation={[0, phase + index * 0.5, 0]}>
                <primitive object={scene} />
            </group>
        </group>
    );
}
