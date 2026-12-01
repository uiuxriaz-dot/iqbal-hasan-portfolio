"use client";

import { useCallback, useRef } from "react";
import * as THREE from "three";
import { useGL, type GLScene } from "./use-gl";

const frag = /* glsl */ `
precision highp float;
uniform float uTime; uniform vec2 uRes; uniform vec2 uMouse; uniform vec3 uA; uniform vec3 uB; uniform vec3 uBg;
varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*n(p); p*=2.02; a*=.5; } return v; }
void main(){
  vec2 uv = vUv; vec2 p = uv; p.x *= uRes.x / uRes.y;
  float t = uTime * .12;
  vec2 q = vec2(fbm(p*1.4 + t), fbm(p*1.4 - t + 3.1));
  vec2 m = uMouse * .5 + .5;
  float f = fbm(p*2.0 + q*1.6 + vec2(t*1.5, -t) + (m-.5)*.6);
  float band = smoothstep(.15, .0, abs(uv.y - .55 - (f-.5)*.9 - sin(uv.x*3. + t*4.)*.08));
  float band2 = smoothstep(.10, .0, abs(uv.y - .35 - (q.x-.5)*.8 - cos(uv.x*2.3 - t*3.)*.1));
  vec3 col = uBg;
  col += uA * band * (.65 + f*.6);
  col += uB * band2 * .55;
  col += uA * pow(f, 3.) * .25;
  float vig = smoothstep(1.25, .2, length(uv - vec2(.6, .5)));
  col *= .55 + vig * .6;
  col += (h(uv*uRes + t) - .5) * .03;
  gl_FragColor = vec4(col, 1.);
}`;

/** Flowing aurora shader plane (emerald + violet) for dark CTA surfaces. */
export function Aurora({ className, a = "#34d27b", b = "#7c5cff", bg = "#06120d" }: { className?: string; a?: string; b?: string; bg?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const setup = useCallback(
    ({ scene, camera, mouse }: GLScene) => {
      const uniforms = {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(1, 1) },
        uMouse: { value: new THREE.Vector2() },
        uA: { value: new THREE.Color(a) },
        uB: { value: new THREE.Color(b) },
        uBg: { value: new THREE.Color(bg) },
      };
      const mat = new THREE.ShaderMaterial({ uniforms, fragmentShader: frag, vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }" });
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
      void camera;
      return {
        frame(t: number) {
          uniforms.uTime.value = t;
          uniforms.uMouse.value.set(mouse.x, mouse.y);
        },
        resize(w: number, h: number) {
          uniforms.uRes.value.set(w, h);
        },
      };
    },
    [a, b, bg],
  );
  useGL(ref, setup);
  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
