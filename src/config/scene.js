// Shared sizing, camera, animation, and shadow settings for the 3D gallery.
import figures from "../data/figures";

export const figuresPerPage = figures.length;
export const gridColumns = 4;
export const targetHeight = 2.4;
export const framing = 1;
export const floorMargin = 0.06;
export const columnFill = 0.9;
export const fov = 30;
export const rotationSpeed = 0.2;
export const minColumnWidth = 120;
export const floorY = 0;
export const contactShadow = {
    width: gridColumns * minColumnWidth,
    blur: 2,
    opacity: 0.5
};
