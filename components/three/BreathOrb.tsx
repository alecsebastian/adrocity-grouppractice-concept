"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { useDisposeOnUnmount } from "./perf";

export type BreathOrbProps = { active: boolean; scale?: MutableRefObject<number>; onReady?: () => void };

function Orb({ scale, onReady }: { scale?: MutableRefObject<number>; onReady?: () => void }) {
  const mesh = useRef<THREE.Mesh>(null);
  const reported = useRef(false);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { uCore: { value: new THREE.Color("#f0b27a") }, uRim: { value: new THREE.Color("#fbf3e6") }, uTime: { value: 0 } },
        vertexShader: /* glsl */ `
          varying vec3 vN; varying vec3 vV;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uCore; uniform vec3 uRim; uniform float uTime;
          varying vec3 vN; varying vec3 vV;
          void main() {
            float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.2);
            float light = 0.55 + 0.45 * dot(vN, normalize(vec3(-0.4, 0.6, 0.7)));
            vec3 col = mix(uCore * light, uRim, f * 0.85);
            float a = mix(0.96, 0.25, f);
            gl_FragColor = vec4(col, a);
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );
  const halo = useMemo(() => new THREE.MeshBasicMaterial({ color: "#f0b27a", transparent: true, opacity: 0.08, depthWrite: false }), []);
  const geo = useMemo(() => new THREE.SphereGeometry(1, 96, 64), []);
  useDisposeOnUnmount([mat, halo, geo]);
  useFrame(({ clock }) => {
    const s = scale?.current ?? 0.85;
    mesh.current?.scale.setScalar(s);
    mat.uniforms.uTime.value = clock.elapsedTime;
    if (!reported.current) {
      reported.current = true;
      requestAnimationFrame(() => onReady?.());
    }
  });
  return (
    <group>
      <mesh ref={mesh} geometry={geo} material={mat} />
      <mesh geometry={geo} material={halo} scale={1.45} />
    </group>
  );
}

export default function BreathOrb({ active, scale, onReady }: BreathOrbProps) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 2]} gl={{ antialias: true, alpha: true }} camera={{ fov: 30, position: [0, 0, 5.2] }} aria-hidden>
      <Orb scale={scale} onReady={onReady} />
    </Canvas>
  );
}
