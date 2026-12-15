// Measures a model and calculates transforms that center it and place it on the floor.
import * as THREE from "three";

export function measureModel(scene) {
    // Measure a neutral clone so transforms from parent groups do not affect bounds.
    const probe = scene.clone(true);
    probe.position.set(0, 0, 0);
    probe.rotation.set(0, 0, 0);
    probe.scale.set(1, 1, 1);
    probe.updateMatrixWorld(true);

    const box = new THREE.Box3();
    const tmp = new THREE.Box3();

    probe.traverse((obj) => {
        if (!obj.isMesh || !obj.visible) return;
        if (obj.isSkinnedMesh) {
            obj.skeleton.update();
            obj.computeBoundingBox();
            tmp.copy(obj.boundingBox).applyMatrix4(obj.matrixWorld);
        } else {
            obj.geometry.computeBoundingBox();
            tmp.copy(obj.geometry.boundingBox).applyMatrix4(obj.matrixWorld);
        }
        box.union(tmp);
    });

    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    return { size, offset: [-center.x, -box.min.y, -center.z] };
}

export function fitScale(size, targetHeight, maxWidth) {
    return Math.min(
        targetHeight / Math.max(size.y, 0.0001),
        maxWidth / Math.max(size.x, size.z, 0.0001)
    );
}

function normalizeModel(scene, targetHeight, maxWidth) {
    const { size, offset } = measureModel(scene);
    return { scale: fitScale(size, targetHeight, maxWidth), offset };
}

export default normalizeModel;
