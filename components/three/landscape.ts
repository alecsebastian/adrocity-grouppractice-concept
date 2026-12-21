import * as THREE from "three";

// Shared sky and ridge shaders for the hero and journey scenes (DESIGN.md 7).
// Colours come from the ridge and sky recipes in DESIGN.md 2.

export type SkyStops = [string, string, string, string, string];

export const DUSK_SKY: SkyStops = ["#ebc193", "#dcc3a4", "#aeb5ad", "#7f98a6", "#4e6f82"];
export const NIGHT_SKY: SkyStops = ["#c9a88a", "#8a8f93", "#4f6472", "#2b4250", "#16242a"];
export const MORNING_SKY: SkyStops = ["#f4e6cf", "#ebdfc8", "#bfd0d3", "#a5c2d1", "#8fb3c7"];

export const RIDGES = ["#1b2b2f", "#2b4250", "#476273", "#718c9c", "#9fb3be", "#c9cfc9"];
export const HAZE = "#e2c6a2";

const noise = /* glsl */ `
  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  float noise1(float x) {
    float i = floor(x); float f = fract(x);
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash(i), hash(i + 1.0), u);
  }
  float fbm(float x) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise1(x); x *= 2.03; a *= 0.5; }
    return v;
  }
`;

export function makeSkyMaterial(stops: SkyStops, sunDir: THREE.Vector3) {
  return new THREE.ShaderMaterial({
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      uStops: { value: stops.map((s) => new THREE.Color(s)) },
      uSunDir: { value: sunDir },
      uSunColor: { value: new THREE.Color("#ffe2b8") },
      uBreath: { value: 0.5 },
      uSunSize: { value: 0.016 },
      uGlow: { value: 1 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uStops[5];
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uBreath;
      uniform float uSunSize;
      uniform float uGlow;
      varying vec3 vWorld;
      void main() {
        vec3 dir = normalize(vWorld - cameraPosition);
        float t = clamp(dir.y / 0.24 + 0.04, 0.0, 1.0);
        vec3 col = uStops[0];
        col = mix(col, uStops[1], smoothstep(0.0, 0.15, t));
        col = mix(col, uStops[2], smoothstep(0.15, 0.38, t));
        col = mix(col, uStops[3], smoothstep(0.38, 0.68, t));
        col = mix(col, uStops[4], smoothstep(0.68, 1.0, t));
        float d = distance(dir, uSunDir);
        float bloom = (0.16 + 0.03 * uBreath) * exp(-d * 7.0) + 0.45 * exp(-d * 30.0);
        float disc = smoothstep(uSunSize, uSunSize * 0.6, d);
        col += uSunColor * bloom * uGlow;
        col = mix(col, vec3(1.0, 0.95, 0.86), disc * uGlow);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

export type RidgeOptions = {
  color: string;
  haze: string;
  top: number;
  amp: number;
  freq: number;
  seed: number;
  mist: number;
  mistDepth: number;
  sunDir: THREE.Vector3;
};

export function makeRidgeMaterial(o: RidgeOptions) {
  return new THREE.ShaderMaterial({
    transparent: true,
    toneMapped: false,
    depthWrite: true,
    uniforms: {
      uColor: { value: new THREE.Color(o.color) },
      uHaze: { value: new THREE.Color(o.haze) },
      uTop: { value: o.top },
      uAmp: { value: o.amp },
      uFreq: { value: o.freq },
      uSeed: { value: o.seed },
      uMist: { value: o.mist },
      uMistDepth: { value: o.mistDepth },
      uSunDir: { value: o.sunDir },
      uSunColor: { value: new THREE.Color("#ffd6a3") },
      uBreath: { value: 0.5 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: /* glsl */ `
      ${noise}
      uniform vec3 uColor; uniform vec3 uHaze; uniform vec3 uSunColor; uniform vec3 uSunDir;
      uniform float uTop; uniform float uAmp; uniform float uFreq; uniform float uSeed;
      uniform float uMist; uniform float uMistDepth; uniform float uBreath;
      varying vec3 vWorld;
      void main() {
        float ridge = uTop + uAmp * (fbm(vWorld.x * uFreq + uSeed) - 0.5) + uAmp * 0.12 * (noise1(vWorld.x * uFreq * 5.0 + uSeed) - 0.5);
        float edge = uAmp * 0.012 + 0.002;
        float alpha = smoothstep(ridge + edge, ridge - edge, vWorld.y);
        if (alpha < 0.01) discard;
        float below = ridge - vWorld.y;
        float mist = smoothstep(0.0, uMistDepth, below) * (uMist + 0.04 * (uBreath - 0.5));
        vec3 col = mix(uColor, uHaze, clamp(mist, 0.0, 1.0));
        vec3 dir = normalize(vWorld - cameraPosition);
        float sun = exp(-distance(dir, uSunDir) * 6.0);
        col += uSunColor * sun * 0.16 * (1.0 - mist * 0.5);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

/** Lerp a material's colour stops toward another set (journey day cycle). */
export function lerpStops(out: THREE.Color[], a: SkyStops, b: SkyStops, t: number) {
  const ca = new THREE.Color();
  const cb = new THREE.Color();
  for (let i = 0; i < 5; i++) out[i].copy(ca.set(a[i])).lerp(cb.set(b[i]), t);
}
