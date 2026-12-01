"use client";

import { useEffect, type RefObject } from "react";
import * as THREE from "three";
import { motionPref } from "@/components/motion/motion-preference";

export type GLScene = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  /** Pointer inside the canvas box, -1..1 (eased). */
  mouse: { x: number; y: number; tx: number; ty: number };
};

/**
 * Mounts a Three.js renderer on `ref`, calls `setup` once, then `frame(t, dt)` every frame while the
 * canvas is on screen. Pauses offscreen and freezes on "reduce motion". Fails silently without WebGL.
 */
export function useGL(ref: RefObject<HTMLCanvasElement>, setup: (gl: GLScene) => { frame: (t: number, dt: number) => void; dispose?: () => void; resize?: (w: number, h: number) => void }) {
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 8;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const api = setup({ scene, camera, renderer, mouse });

    const resize = () => {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      api.resize?.(w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.ty = -(((e.clientY - r.top) / r.height) * 2 - 1);
    };
    addEventListener("pointermove", move, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { rootMargin: "100px" });
    io.observe(canvas);

    let raf = 0;
    let prev = performance.now();
    let t = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      if (!visible || document.hidden) return;
      const still = motionPref.get();
      if (!still) t += dt;
      mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 4);
      mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 4);
      api.frame(t, still ? 0 : dt);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener("pointermove", move);
      api.dispose?.();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      renderer.dispose();
    };
  }, [ref, setup]);
}
