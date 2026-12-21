"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, PerformanceMonitor } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { HAZE, RIDGES, DUSK_SKY, makeRidgeMaterial, makeSkyMaterial } from "./landscape";
import { archShape, plasterBump, slabGeometry, vesselProfile } from "./geometry";
import { maxDprFor, useDisposeOnUnmount } from "./perf";

// "The window" (DESIGN.md 7). Window centred at world origin; the camera is
// offset per viewport so the window lands on the stage's right third.

const WIN = { width: 1.9, sill: -1.2, spring: 0.35 }; // spring = where the arch begins
const R = WIN.width / 2;
const WALL_T = 0.7;
const VIEW_DIST = 8;
const WIN_CENTER_Y = (WIN.sill + WIN.spring + R) / 2;
const SUN_WIN = new THREE.Vector3(0.12, 0.08, 0); // where the sun sits in the window plane
// One shared vector: materials hold a reference, the rig re-aims it when framing changes.
const sunDir = new THREE.Vector3(0, 0, -1);
function aimSun(camX: number, camY: number) {
  sunDir.set(SUN_WIN.x - camX, SUN_WIN.y - camY, -VIEW_DIST).normalize();
}

export type HeroSceneProps = {
  active: boolean;
  still?: boolean;
  progress?: MutableRefObject<number>;
  onReady?: () => void;
};

const EYE_Y = WIN_CENTER_Y - 0.2;

/**
 * Off-axis framing: the camera always looks straight at the window from eye
 * height, and a lens shift (setViewOffset) places the window on the stage's
 * right third. Perspective is identical at every aspect ratio.
 */
function framing(w: number, h: number) {
  const aspect = w / h;
  const fov = aspect < 0.6 ? 58 : aspect < 1 ? 44 : aspect < 1.7 ? 33 : 30;
  const visH = 2 * VIEW_DIST * Math.tan(THREE.MathUtils.degToRad(fov / 2));
  let sx = 0.5;
  let sy = aspect < 0.6 ? 0.22 : 0.3;
  if (aspect >= 1) {
    const stageW = Math.min(w, h * 1.7778);
    sx = ((w - stageW) / 2 + 0.66 * stageW) / w;
    sy = 0.46;
    if (w < 1024) {
      sx = 0.5;
      sy = 0.34;
    }
  }
  const naturalY = 0.5 - (WIN_CENTER_Y - EYE_Y) / visH;
  return { fov, ox: -(sx - 0.5) * w, oy: -(sy - naturalY) * h };
}

aimSun(0, EYE_Y);

function Rig({ still, progress }: { still?: boolean; progress?: MutableRefObject<number> }) {
  const { camera, size, gl } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const damped = useRef({ x: 0, y: 0, p: 0 });
  const frame = useMemo(() => framing(size.width, size.height), [size.width, size.height]);

  useEffect(() => {
    if (still || window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [still]);

  useFrame((_, dt) => {
    const cam = camera as THREE.PerspectiveCamera;
    const k = 1 - Math.exp(-dt / 0.9);
    const d = damped.current;
    d.x += (pointer.current.x - d.x) * k;
    d.y += (pointer.current.y - d.y) * k;
    d.p += ((progress?.current ?? 0) - d.p) * (1 - Math.exp(-dt / 0.25));
    const p = d.p;
    cam.fov = frame.fov;
    // As the camera enters the window, the lens shift relaxes toward centre.
    const shift = 1 - 0.55 * p;
    cam.setViewOffset(size.width, size.height, frame.ox * shift, frame.oy * shift, size.width, size.height);
    const z = VIEW_DIST - 2.6 * p;
    const y = EYE_Y - 0.15 * p;
    cam.position.set(0, y, z);
    const yaw = THREE.MathUtils.degToRad(2.5) * d.x;
    const pitch = THREE.MathUtils.degToRad(1.5) * -d.y - THREE.MathUtils.degToRad(3) * p;
    cam.lookAt(Math.tan(yaw) * z, y + Math.tan(pitch) * z, 0);
    gl.toneMappingExposure = 1 + 0.12 * p;
  });
  return null;
}

function World({ still, onReady }: { still?: boolean; onReady?: () => void }) {
  const sky = useMemo(() => makeSkyMaterial(DUSK_SKY, sunDir), []);

  // Ridge tops are authored as heights in the window plane, then projected back to depth.
  const ridges = useMemo(() => {
    const layout = [
      { z: -3, win: -0.92, amp: 0.5, freq: 0.42, mist: 0.16, mistDepth: 0.9 },
      { z: -7, win: -0.68, amp: 0.85, freq: 0.3, mist: 0.3, mistDepth: 1.4 },
      { z: -13, win: -0.47, amp: 1.3, freq: 0.17, mist: 0.4, mistDepth: 2.4 },
      { z: -22, win: -0.26, amp: 2.4, freq: 0.14, mist: 0.5, mistDepth: 3.6 },
      { z: -36, win: -0.1, amp: 3.4, freq: 0.085, mist: 0.58, mistDepth: 5.5 },
      { z: -60, win: 0.02, amp: 5.2, freq: 0.05, mist: 0.62, mistDepth: 9 },
    ];
    const eyeY = EYE_Y;
    return layout.map((l, i) => {
      const dist = VIEW_DIST - l.z;
      const top = eyeY + (l.win - eyeY) * (dist / VIEW_DIST);
      const width = 8 + dist * 1.1;
      const height = 12 + dist * 0.6;
      const mat = makeRidgeMaterial({ color: RIDGES[i], haze: HAZE, top, amp: l.amp, freq: l.freq, seed: 11.3 * (i + 1), mist: l.mist, mistDepth: l.mistDepth, sunDir });
      return { ...l, top, width, height, mat, key: i };
    });
  }, []);

  // Wall: a compact arch piece around each opening plus plain slabs, so the
  // triangulated face never has long slivers (they crack on some rasterisers).
  const wallGeo = useMemo(() => {
    const piece = (cx: number, w: number, h: number, hole: THREE.Path) => {
      const shape = new THREE.Shape();
      shape.moveTo(cx - w / 2, -3);
      shape.lineTo(cx + w / 2, -3);
      shape.lineTo(cx + w / 2, h - 3);
      shape.lineTo(cx - w / 2, h - 3);
      shape.lineTo(cx - w / 2, -3);
      shape.holes.push(hole);
      const g = new THREE.ExtrudeGeometry(shape, { depth: WALL_T, bevelEnabled: false, curveSegments: 48 });
      g.translate(0, 0, -WALL_T);
      return g;
    };
    const main = piece(0, 3, 6, archShape(0, WIN.sill, WIN.width, WIN.spring - WIN.sill));
    // Blind arch: only reaches the frame on 21:9 and wider, keeps the side zone composed.
    const blind = piece(-5.85, 2.2, 6, archShape(-5.85, WIN.sill + 0.2, WIN.width * 0.8, (WIN.spring - WIN.sill) * 0.85));
    return { main, blind };
  }, []);
  const slabs = useMemo(
    () =>
      [
        { x: -3.125, y: 0, w: 3.27, h: 6 }, // between blind arch and window
        { x: -21.95, y: 0, w: 30.02, h: 6 }, // far left
        { x: 16.5, y: 0, w: 30.02, h: 6 }, // right
        { x: 0, y: 18, w: 80, h: 30.02 }, // above
        { x: 0, y: -18, w: 80, h: 30.02 }, // below
      ].map((sl) => slabGeometry(sl.x, sl.y, sl.w, sl.h)),
    [],
  );

  const bump = useMemo(() => plasterBump(), []);
  const plaster = useMemo(() => new THREE.MeshStandardMaterial({ color: "#b3b2a7", roughness: 0.94, metalness: 0, bumpMap: bump, bumpScale: 0.6 }), [bump]);
  const ceramicLight = useMemo(() => new THREE.MeshStandardMaterial({ color: "#e8e0d2", roughness: 0.38 }), []);
  const ceramicDark = useMemo(() => new THREE.MeshStandardMaterial({ color: "#46595f", roughness: 0.42 }), []);
  const cupGeo = useMemo(() => new THREE.LatheGeometry(vesselProfile("cup"), 64), []);
  const vaseGeo = useMemo(() => new THREE.LatheGeometry(vesselProfile("vase"), 64), []);
  const glow = useRef<THREE.Mesh>(null);
  const bounce = useRef<THREE.PointLight>(null);
  const key = useRef<THREE.DirectionalLight>(null);
  const reported = useRef(false);
  const glowMap = useMemo(radialTexture, []);

  useDisposeOnUnmount([sky, plaster, ceramicLight, ceramicDark, wallGeo.main, wallGeo.blind, ...slabs, cupGeo, vaseGeo, bump, glowMap, ...ridges.map((r) => r.mat)]);

  useFrame(({ clock }) => {
    // 6s breathing cadence.
    const b = still ? 0.5 : 0.5 - 0.5 * Math.cos((clock.elapsedTime / 6) * Math.PI * 2);
    sky.uniforms.uBreath.value = b;
    ridges.forEach((r) => (r.mat.uniforms.uBreath.value = b));
    if (bounce.current) bounce.current.intensity = 3.2 * (0.94 + 0.12 * b);
    if (key.current) key.current.intensity = 2.2 * (0.94 + 0.12 * b);
    if (glow.current) (glow.current.material as THREE.MeshBasicMaterial).opacity = 0.045 + 0.015 * b;
    if (!reported.current) {
      reported.current = true;
      requestAnimationFrame(() => onReady?.());
    }
  });

  const sillY = WIN.sill;
  return (
    <>
      <mesh position={[0, 0, -140]} material={sky}>
        <planeGeometry args={[400, 220]} />
      </mesh>
      {ridges.map((r) => (
        <mesh key={r.key} position={[0, r.top - r.height / 2 + r.amp, r.z]} material={r.mat} renderOrder={-r.key}>
          <planeGeometry args={[r.width, r.height]} />
        </mesh>
      ))}

      <mesh geometry={wallGeo.main} material={plaster} />
      <mesh geometry={wallGeo.blind} material={plaster} />
      {slabs.map((g, i) => (
        <mesh key={i} geometry={g} material={plaster} />
      ))}
      {/* Back panel closing the blind arch recess. */}
      <mesh position={[-5.85, 0, -0.16]} material={plaster}>
        <planeGeometry args={[2, 4]} />
      </mesh>

      {/* Sill */}
      <mesh position={[0, sillY - 0.04, -WALL_T / 2 + 0.12]} material={plaster}>
        <boxGeometry args={[WIN.width + 0.36, 0.08, WALL_T + 0.36]} />
      </mesh>
      <mesh geometry={cupGeo} material={ceramicLight} position={[0.42, sillY, 0.02]} />
      <mesh geometry={vaseGeo} material={ceramicDark} position={[0.63, sillY, -0.12]} />
      <ContactShadows position={[0.3, sillY + 0.002, -0.05]} scale={[2.2, 0.9]} opacity={0.5} blur={2.6} far={0.8} resolution={512} frames={1} color="#1a1410" />

      {/* Light in the air of the room, in front of the opening. */}
      <mesh ref={glow} position={[0, WIN_CENTER_Y + 0.1, 0.6]}>
        <planeGeometry args={[5.5, 5.5]} />
        <meshBasicMaterial transparent opacity={0.11} depthWrite={false} blending={THREE.AdditiveBlending} map={glowMap} color="#ffd9ad" />
      </mesh>

      <hemisphereLight args={["#8fa9b8", "#2a2622", 0.9]} />
      <directionalLight ref={key} position={[-1.5, 3, -12]} intensity={2.2} color="#ffd6a3" />
      <pointLight ref={bounce} position={[0.1, WIN_CENTER_Y - 0.4, 1.4]} intensity={3.2} distance={9} decay={2} color="#f6cfa2" />
      <pointLight position={[0.2, sillY + 0.6, -0.9]} intensity={1.4} distance={2.4} decay={2} color="#ffe2be" />
    </>
  );
}

function radialTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.35, "rgba(255,255,255,0.45)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export default function HeroScene({ active, still, progress, onReady }: HeroSceneProps) {
  const [dpr, setDpr] = useState(1);
  useEffect(() => setDpr(maxDprFor(window.innerWidth, window.innerHeight)), []);
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={still ? 1 : dpr}
      gl={{ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!still, toneMapping: THREE.ACESFilmicToneMapping }}
      camera={{ fov: 30, near: 0.1, far: 400, position: [0, 0, VIEW_DIST] }}
      aria-hidden
    >
      {!still ? <PerformanceMonitor onDecline={() => setDpr((d) => Math.max(1, d - 0.25))} /> : null}
      <Rig still={still} progress={progress} />
      <World still={still} onReady={onReady} />
    </Canvas>
  );
}
