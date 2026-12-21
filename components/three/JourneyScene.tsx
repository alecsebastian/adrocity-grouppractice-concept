"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { HAZE, MORNING_SKY, NIGHT_SKY, DUSK_SKY, RIDGES, lerpStops, makeRidgeMaterial, makeSkyMaterial, type SkyStops } from "./landscape";
import { archShape } from "./geometry";
import { maxDprFor, useDisposeOnUnmount } from "./perf";

// "Evening to morning" (DESIGN.md 7). One world, three stations along x.
// The camera trucks between them as the section scrolls.

export type JourneySceneProps = { active: boolean; still?: boolean; stage?: number; progress?: MutableRefObject<number>; onReady?: () => void };

const STATIONS = [
  { pos: new THREE.Vector3(-1.2, 1.1, 5.6), look: new THREE.Vector3(-0.5, 0.35, -1.6) },
  { pos: new THREE.Vector3(10.9, 1.7, 6.2), look: new THREE.Vector3(11.3, 0.25, -1.2) },
  { pos: new THREE.Vector3(23.2, 1.3, 4.7), look: new THREE.Vector3(22.9, 1.05, -1.8) },
];
const SKIES: SkyStops[] = [NIGHT_SKY, DUSK_SKY, MORNING_SKY];
const SUN_Y = [-0.06, 0.02, 0.09];
const FOG = ["#1b2a31", "#6f7f86", "#c9cfc9"].map((c) => new THREE.Color(c));

/** Station index (0..2, fractional) from section progress with holds at each station. */
function stationAt(p: number) {
  const ease = (t: number) => t * t * (3 - 2 * t);
  if (p < 0.18) return 0;
  if (p < 0.45) return ease((p - 0.18) / 0.27);
  if (p < 0.58) return 1;
  if (p < 0.85) return 1 + ease((p - 0.58) / 0.27);
  return 2;
}

function hillY(cx: number, cz: number, sx: number, sy: number, sz: number, baseY: number, x: number, z: number) {
  const k = 1 - ((x - cx) / sx) ** 2 - ((z - cz) / sz) ** 2;
  return baseY + sy * Math.sqrt(Math.max(0, k));
}

function Rig({ still, stage = 0, progress }: { still?: boolean; stage?: number; progress?: MutableRefObject<number> }) {
  const { camera, size } = useThree();
  const pointer = useRef({ x: 0, y: 0, dx: 0, dy: 0 });
  const s = useRef(stage);
  useEffect(() => {
    if (still || window.matchMedia("(pointer: coarse)").matches) return;
    const on = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, [still]);
  const portrait = size.width / size.height < 1;
  const tmpP = useMemo(() => new THREE.Vector3(), []);
  const tmpL = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    const target = still ? stage : stationAt(progress?.current ?? 0);
    s.current += (target - s.current) * (still ? 1 : 1 - Math.exp(-dt / 0.35));
    const i = Math.min(1, Math.floor(s.current));
    const t = s.current - i;
    tmpP.lerpVectors(STATIONS[i].pos, STATIONS[i + 1].pos, t);
    tmpL.lerpVectors(STATIONS[i].look, STATIONS[i + 1].look, t);
    // Lift between stations: a gentle arc, never a swoop.
    tmpP.y += Math.sin(t * Math.PI) * 0.6;
    if (portrait) tmpP.z += 2.2;
    const pt = pointer.current;
    const k = 1 - Math.exp(-dt / 0.9);
    pt.dx += (pt.x - pt.dx) * k;
    pt.dy += (pt.y - pt.dy) * k;
    camera.position.copy(tmpP);
    tmpL.x += pt.dx * 0.12;
    tmpL.y -= pt.dy * 0.06;
    camera.lookAt(tmpL);
    (camera as THREE.PerspectiveCamera).fov = portrait ? 48 : 34;
    camera.updateProjectionMatrix();
    camera.userData.station = s.current;
  });
  return null;
}

function World({ onReady }: { onReady?: () => void }) {
  const { camera, scene } = useThree();
  const sunDir = useMemo(() => new THREE.Vector3(0.05, SUN_Y[0], -1).normalize(), []);
  const sky = useMemo(() => makeSkyMaterial(NIGHT_SKY, sunDir), [sunDir]);

  const ridges = useMemo(
    () =>
      [
        { z: -9, top: 0.2, amp: 1.2, freq: 0.16, mist: 0.3, md: 1.6 },
        { z: -16, top: 0.9, amp: 1.9, freq: 0.11, mist: 0.42, md: 2.6 },
        { z: -28, top: 1.8, amp: 3.0, freq: 0.07, mist: 0.52, md: 4 },
        { z: -48, top: 3.0, amp: 4.4, freq: 0.045, mist: 0.6, md: 6.5 },
        { z: -80, top: 4.6, amp: 6.5, freq: 0.03, mist: 0.64, md: 10 },
      ].map((r, i) => ({ ...r, key: i, mat: makeRidgeMaterial({ color: RIDGES[i + 1], haze: HAZE, top: r.top, amp: r.amp, freq: r.freq, seed: 7.7 * (i + 2), mist: r.mist, mistDepth: r.md, sunDir }) })),
    [sunDir],
  );

  const hillMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3a4e55", roughness: 1 }), []);
  const plaster = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d4cabb", roughness: 0.95 }), []);
  const fabricA = useMemo(() => new THREE.MeshStandardMaterial({ color: "#c9b79c", roughness: 0.9 }), []);
  const fabricB = useMemo(() => new THREE.MeshStandardMaterial({ color: "#5f747c", roughness: 0.9 }), []);
  const wood = useMemo(() => new THREE.MeshStandardMaterial({ color: "#6b4e38", roughness: 0.7 }), []);
  const windowLit = useMemo(() => new THREE.MeshBasicMaterial({ color: "#ffcf96" }), []);
  const pathA = useMemo(() => new THREE.MeshBasicMaterial({ color: "#f0b27a" }), []);
  const pathB = useMemo(() => new THREE.MeshBasicMaterial({ color: "#9cc2d6" }), []);

  const hillGeo = useMemo(() => new THREE.SphereGeometry(1, 64, 32), []);
  const houseMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8f8576", roughness: 0.95 }), []);
  const roomMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#e3d9c9", roughness: 0.95 }), []);
  const patchMat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#ffe2be", transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }), []);
  // Gable roof: a triangular prism with its ridge running left to right.
  const roofGeo = useMemo(() => {
    const t = new THREE.Shape();
    t.moveTo(-0.38, 0);
    t.lineTo(0.38, 0);
    t.lineTo(0, 0.34);
    t.lineTo(-0.38, 0);
    const g = new THREE.ExtrudeGeometry(t, { depth: 1.0, bevelEnabled: false });
    g.translate(0, 0, -0.5);
    g.rotateY(Math.PI / 2);
    return g;
  }, []);
  // Morning light falling through the arch onto the floor.
  const patchGeo = useMemo(() => {
    const sh = new THREE.Shape(archShape(0, 0, 2.3, 1.35).getPoints(48));
    const g = new THREE.ShapeGeometry(sh);
    g.scale(1, 1.15, 1);
    return g;
  }, []);

  // Paths on hill B: two curves that meet near the crest.
  const paths = useMemo(() => {
    const H = { cx: 12.6, cz: -1.2, sx: 7, sy: 1.6, sz: 4.2, by: -1.5 };
    const mk = (pts: [number, number][]) => {
      const v = pts.map(([x, z]) => new THREE.Vector3(x, hillY(H.cx, H.cz, H.sx, H.sy, H.sz, H.by, x, z) + 0.03, z));
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(v), 120, 0.03, 8, false);
    };
    return [
      mk([[8.2, 1.6], [9.6, 0.9], [10.8, 0.1], [11.9, -0.6], [12.6, -1.2]]),
      mk([[17.2, 1.4], [15.9, 0.7], [14.6, 0.2], [13.4, -0.5], [12.6, -1.2]]),
    ];
  }, []);

  const roomWall = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(19.5, 0);
    shape.lineTo(28.5, 0);
    shape.lineTo(28.5, 4.2);
    shape.lineTo(19.5, 4.2);
    shape.lineTo(19.5, 0);
    shape.holes.push(archShape(24, 0.55, 2.3, 1.35));
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.35, bevelEnabled: false, curveSegments: 40 });
    g.translate(0, 0, -2.15);
    return g;
  }, []);

  const lamp = useRef<THREE.PointLight>(null);
  const roomLight = useRef<THREE.PointLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  const reported = useRef(false);
  const fog = useMemo(() => new THREE.Fog(FOG[0], 6, 40), []);

  useEffect(() => {
    scene.fog = fog;
    return () => {
      scene.fog = null;
    };
  }, [scene, fog]);

  useDisposeOnUnmount([sky, houseMat, roomMat, patchMat, roofGeo, patchGeo, hillMat, plaster, fabricA, fabricB, wood, windowLit, pathA, pathB, hillGeo, roomWall, ...paths, ...ridges.map((r) => r.mat)]);

  useFrame(({ clock }) => {
    const st = (camera.userData.station as number) ?? 0;
    const i = Math.min(1, Math.floor(st));
    const t = st - i;
    lerpStops(sky.uniforms.uStops.value, SKIES[i], SKIES[i + 1], t);
    sunDir.set(0.05, THREE.MathUtils.lerp(SUN_Y[i], SUN_Y[i + 1], t), -1).normalize();
    sky.uniforms.uGlow.value = THREE.MathUtils.clamp(0.35 + st * 0.35, 0, 1);
    const b = 0.5 - 0.5 * Math.cos((clock.elapsedTime / 6) * Math.PI * 2);
    sky.uniforms.uBreath.value = b;
    ridges.forEach((r, k) => {
      r.mat.uniforms.uBreath.value = b;
      (r.mat.uniforms.uColor.value as THREE.Color).set(RIDGES[k + 1]).lerp(FOG[0], Math.max(0, 1 - st) * 0.35);
      (r.mat.uniforms.uHaze.value as THREE.Color).set(HAZE).lerp(FOG[0], Math.max(0, 1 - st) * 0.6);
    });
    fog.color.copy(FOG[i]).lerp(FOG[i + 1], t);
    if (hemi.current) hemi.current.intensity = 1.6 + st * 0.9;
    if (sun.current) sun.current.intensity = 0.3 + st * 1.2;
    if (lamp.current) lamp.current.intensity = 1.1 * (1 - Math.min(1, st)) * (0.95 + 0.1 * b);
    if (roomLight.current) roomLight.current.intensity = 4 * Math.max(0, st - 1);
    if (!reported.current) {
      reported.current = true;
      requestAnimationFrame(() => onReady?.());
    }
  });

  const chair = (x: number, rot: number, mat: THREE.Material) => (
    <group position={[x, 0, 0.1]} rotation={[0, rot, 0]}>
      <RoundedBox args={[0.66, 0.16, 0.62]} radius={0.06} smoothness={4} position={[0, 0.43, 0]} material={mat} />
      <RoundedBox args={[0.66, 0.6, 0.13]} radius={0.06} smoothness={4} position={[0, 0.78, -0.26]} rotation={[-0.14, 0, 0]} material={mat} />
      {[[-0.26, -0.24], [0.26, -0.24], [-0.26, 0.24], [0.26, 0.24]].map(([lx, lz]) => (
        <mesh key={`${lx}${lz}`} position={[lx, 0.18, lz]} material={wood}>
          <cylinderGeometry args={[0.025, 0.02, 0.36, 10]} />
        </mesh>
      ))}
    </group>
  );

  return (
    <>
      <mesh position={[12, 0, -150]} material={sky}>
        <planeGeometry args={[520, 260]} />
      </mesh>
      {ridges.map((r) => (
        <mesh key={r.key} position={[12, r.top - 20 + r.amp, r.z]} material={r.mat}>
          <planeGeometry args={[140 + -r.z * 1.2, 40]} />
        </mesh>
      ))}

      {/* Station A: a lit window on a near hill */}
      <mesh geometry={hillGeo} material={hillMat} position={[0.6, -1.4, -1.6]} scale={[6.5, 1.4, 4]} />
      <group position={[0.8, -0.04, -1.6]} scale={0.8}>
        <mesh position={[0, 0.28, 0]} material={houseMat}>
          <boxGeometry args={[0.9, 0.56, 0.62]} />
        </mesh>
        <mesh geometry={roofGeo} material={wood} position={[0, 0.56, 0]} />
        <mesh position={[0.18, 0.28, 0.312]} material={windowLit}>
          <planeGeometry args={[0.16, 0.2]} />
        </mesh>
        <pointLight ref={lamp} position={[0.18, 0.28, 0.55]} color="#ffcf96" intensity={1.1} distance={2.6} decay={2} />
      </group>

      {/* Station B: two paths meet */}
      <mesh geometry={hillGeo} material={hillMat} position={[12.6, -1.5, -1.2]} scale={[7, 1.6, 4.2]} />
      <mesh geometry={paths[0]} material={pathA} />
      <mesh geometry={paths[1]} material={pathB} />
      <mesh position={[12.6, 0.16, -1.2]} material={windowLit}>
        <sphereGeometry args={[0.07, 24, 16]} />
      </mesh>

      {/* Station C: a room with two chairs, facing the window */}
      <mesh geometry={hillGeo} material={hillMat} position={[24, -1.6, 0]} scale={[7.5, 1.6, 5]} />
      <mesh position={[24, 0.001, 0.4]} rotation={[-Math.PI / 2, 0, 0]} material={plaster}>
        <planeGeometry args={[9, 5.2]} />
      </mesh>
      <mesh geometry={roomWall} material={roomMat} />
      <mesh geometry={patchGeo} material={patchMat} position={[24.25, 0.004, -1.8]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.9, -0.95, 1]} />
      <mesh position={[19.5, 2.1, 0.4]} rotation={[0, Math.PI / 2, 0]} material={roomMat}>
        <planeGeometry args={[5.2, 4.2]} />
      </mesh>
      <mesh position={[28.5, 2.1, 0.4]} rotation={[0, -Math.PI / 2, 0]} material={roomMat}>
        <planeGeometry args={[5.2, 4.2]} />
      </mesh>
      {chair(23.2, 0.55, fabricA)}
      {chair(24.8, -0.55, fabricB)}
      <mesh position={[24, 0.25, -0.35]} material={wood}>
        <cylinderGeometry args={[0.22, 0.22, 0.5, 32]} />
      </mesh>
      <pointLight ref={roomLight} position={[24, 2.2, 1.2]} color="#ffe2be" intensity={0} distance={7} decay={2} />

      <hemisphereLight ref={hemi} args={["#9fb9c8", "#2a2622", 0.35]} />
      <directionalLight ref={sun} position={[6, 4, -10]} color="#ffd6a3" intensity={0.2} />
    </>
  );
}

export default function JourneyScene({ active, still, stage = 0, progress, onReady }: JourneySceneProps) {
  const [dpr, setDpr] = useState(1);
  useEffect(() => setDpr(maxDprFor(window.innerWidth, window.innerHeight)), []);
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={still ? 1 : dpr}
      gl={{ antialias: true, preserveDrawingBuffer: !!still, toneMapping: THREE.ACESFilmicToneMapping }}
      camera={{ fov: 34, near: 0.1, far: 500, position: STATIONS[0].pos.toArray() }}
      aria-hidden
    >
      {!still ? <PerformanceMonitor onDecline={() => setDpr((d) => Math.max(1, d - 0.25))} /> : null}
      <Rig still={still} stage={stage} progress={progress} />
      <World onReady={onReady} />
    </Canvas>
  );
}
