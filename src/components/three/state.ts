/** Mutable runtime state shared by the 3D layers (kept outside React: it changes every frame). */
export const pointer = { x: 0, y: 0, cx: -1, cy: -1 };
/** 0 → 1 page reveal factor, tweened by the page-motion layer. */
export const intro = { v: 0 };
