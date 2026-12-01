"use client";

import { useCallback, useRef } from "react";
import * as THREE from "three";
import { useGL, type GLScene } from "./use-gl";
import { intro } from "./state";

const vert = /* glsl */ `
uniform float uTime; uniform float uIntro; uniform vec2 uMouse;
attribute float aSeed; attribute float aSize;
varying float vAlpha; varying float vMix;
// cheap 3D noise
vec3 hash(vec3 p){ p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))); return -1.0+2.0*fract(sin(p)*43758.5453123); }
float noise(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); vec3 u=f*f*(3.0-2.0*f);
 return mix(mix(mix(dot(hash(i),f),dot(hash(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(hash(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(hash(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
            mix(mix(dot(hash(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(hash(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(hash(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(hash(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z); }
void main(){
  vec3 p = position;
  float n = noise(p*0.9 + uTime*0.25 + aSeed);
  p *= 1.0 + n*0.35;
  // gather from a scattered state while the page reveals
  vec3 scatter = normalize(p + vec3(aSeed-0.5)) * (6.0 + aSeed*6.0);
  p = mix(scatter, p, smoothstep(0.0, 1.0, uIntro));
  // pointer pushes particles a little
  vec3 m = vec3(uMouse*2.2, 1.2);
  float d = distance(p, m);
  p += normalize(p - m) * smoothstep(1.6, 0.0, d) * 0.45;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * (1.0 + n) * (18.0 / -mv.z);
  vAlpha = smoothstep(-2.5, 2.5, p.z) * 0.85 + 0.15;
  vMix = aSeed;
}`;

const frag = /* glsl */ `
varying float vAlpha; varying float vMix;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.0, d);
  vec3 c = mix(vec3(0.204,0.824,0.482), vec3(0.71,0.96,0.81), vMix*vMix);
  gl_FragColor = vec4(c, a * vAlpha);
}`;

/** Hero WebGL layer: a breathing emerald particle sphere with orbit rings that reacts to the pointer. */
export function HeroScene({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const setup = useCallback(({ scene, camera, mouse }: GLScene) => {
    camera.position.z = 9;
    const group = new THREE.Group();
    scene.add(group);

    const N = typeof window !== "undefined" && innerWidth < 768 ? 1400 : 2600;
    const pos = new Float32Array(N * 3);
    const seed = new Float32Array(N);
    const size = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      // fibonacci sphere for an even shell
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      const R = 2.6 + (Math.random() - 0.5) * 0.25;
      pos.set([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R], i * 3);
      seed[i] = Math.random();
      size[i] = 1.2 + Math.random() * 2.4;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    const uniforms = { uTime: { value: 0 }, uIntro: { value: 0 }, uMouse: { value: new THREE.Vector2() } };
    const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    group.add(new THREE.Points(geo, mat));

    const ringMat = new THREE.MeshBasicMaterial({ color: 0x34d27b, transparent: true, opacity: 0.35 });
    const rings = [3.4, 4.1].map((r, i) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 8, 220), ringMat);
      m.rotation.x = Math.PI / 2.3 + i * 0.35;
      m.rotation.y = i * 0.5;
      group.add(m);
      return m;
    });
    // satellites on the rings
    const satGeo = new THREE.SphereGeometry(0.07, 16, 16);
    const satMat = new THREE.MeshBasicMaterial({ color: 0xb5f5ce });
    const sats = rings.map((ring) => {
      const s = new THREE.Mesh(satGeo, satMat);
      ring.add(s);
      return s;
    });

    return {
      frame(t: number) {
        uniforms.uTime.value = t;
        uniforms.uIntro.value = intro.v;
        uniforms.uMouse.value.set(mouse.x, mouse.y);
        group.rotation.y = t * 0.08 + mouse.x * 0.35;
        group.rotation.x = -mouse.y * 0.25;
        const sc = scrollY / innerHeight;
        group.position.y = sc * 1.2;
        group.scale.setScalar(1 + sc * 0.25);
        sats.forEach((s, i) => {
          const a = t * (0.5 + i * 0.2) + i * 2;
          const r = i ? 4.1 : 3.4;
          s.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
        });
      },
    };
  }, []);
  useGL(ref, setup);
  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
