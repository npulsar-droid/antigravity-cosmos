/**
 * ANTIGRAVITY COSMOS — Browser-Native Mini Mitaka × General-Relativistic Black Hole
 * Zero external dependencies: Pure WebGL2 (GLSL 300 es) + 80,000 GPU Point-Cloud Stars/Galaxies
 * + Nano Banana 3 Seamless Cosmic Textures + Procedural Web Audio Cosmic Soundscape
 */

const I18N = {
  ja: {
    appTitle: 'ブラウザ版ミニ Mitaka × 重力レンズ・ブラックホール',
    lblScale: '観測スケール',
    lblLight: '光速到達時間',
    lblRegion: '現在宙域',
    audioOff: '宇宙音 OFF',
    audioOn: '宇宙音 ON',
    tourOff: '自動飛行 (C)',
    tourOn: '飛行停止 (C)',
    recOff: '直録',
    recOn: '録画停止',
    panelBtn: '設定',
    agBtnOff: 'ANTIGRAVITY モード（負の重力レンズ）: OFF',
    agBtnOn: '⚡ ANTIGRAVITY 発動中（負質量・反重力レンズ）',
    agHint: 'シュヴァルツシルト計量の符号 α を反転し、光を内側ではなく外側へ曲げる「負質量・反重力レンズ」へ切り替えます。',
    lblMetric: '重力レンズ計量 α（負＝反重力 / 0＝平坦 / 正＝BH）',
    lblDisk: '降着円盤・ドップラービーミング強度',
    lblTime: '時間進行（Mitaka タイムワープ）',
    lblLabels: '天体ラベル・軌道ガイド表示',
    lblOrbit: '緩やかな自動公転カメラ',
    shortcuts: 'ドラッグ：360°移動 · ホイール：ズーム · <kbd>C</kbd> 自動飛行 · <kbd>G</kbd> 反重力 · <kbd>1</kbd>–<kbd>5</kbd> ワープ · <kbd>H</kbd> UI非表示',
    w0: '🌍 地球軌道',
    w1: '☀️ 太陽系',
    w2: '🕳️ ブラックホール',
    w3: '🌌 天の川銀河',
    w4: '🕸️ 大規模構造',
    regions: [
      {
        name: '地球軌道 (Earth Orbit)',
        title: '🌍 地球軌道（12,742 km）',
        desc: 'Nano Banana 3 が生成した正距円筒マップから、大気のレイリー散乱・海面の太陽光スペキュラ反射・夜側の都市光・月の公転を単一 WebGL2 シェーダーでリアルタイム描画。',
      },
      {
        name: '太陽系 (Solar System)',
        title: '☀️ 太陽系（~5.2 AU / 43光分）',
        desc: '太陽コロナを中心に、内惑星・地球・火星・木星（NB3 大赤斑テクスチャ）・環を持つ土星まで公転軌道ごと一望できるミニ Mitaka 太陽系ビュー。',
      },
      {
        name: 'いて座A* (Sagittarius A*)',
        title: '🕳️ 超大質量ブラックホール（一般相対論レイマーチング）',
        desc: '光の測地線方程式 a = -(3/2)α h² r / |r|⁵ をリアルタイム積分。背景の NB3 天の川がアインシュタインリング状に歪み、降着円盤が相対論的ドップラー効果で片側青白く輝きます。ANTIGRAVITY で α を負に反転可能！',
      },
      {
        name: '天の川銀河 (Milky Way)',
        title: '🌌 天の川銀河（直径 105,700 光年）',
        desc: '80,000 個の GPU 恒星パーティクルが描く4本腕の棒渦巻銀河。中心のいて座A*から約 26,000 光年離れたオリオン腕に私たちの太陽系が位置します。',
      },
      {
        name: '宇宙の大規模構造 (Cosmic Web)',
        title: '🕸️ 観測可能な宇宙の大規模構造（138億光年）',
        desc: '銀河団がダークマターの重力網に沿ってフィラメント（泡構造）を形作る宇宙最大スケール。地球軌道から約18桁のシームレス対数航行の終着点です。',
      },
    ],
  },
  en: {
    appTitle: 'Browser Mini-Mitaka × Relativistic Black Hole',
    lblScale: 'SCALE SPAN',
    lblLight: 'LIGHT TRAVEL',
    lblRegion: 'COSMIC TIER',
    audioOff: 'Audio OFF',
    audioOn: 'Audio ON',
    tourOff: 'Auto Tour (C)',
    tourOn: 'Stop Tour (C)',
    recOff: 'Rec',
    recOn: 'Stop Rec',
    panelBtn: 'Controls',
    agBtnOff: 'ANTIGRAVITY MODE (Negative Lensing): OFF',
    agBtnOn: '⚡ ANTIGRAVITY ACTIVE (Repulsive Metric)',
    agHint: 'Flips the sign of the Schwarzschild lensing metric α < 0, bending light rays outward like a theoretical negative-mass exotic-matter lens.',
    lblMetric: 'Lensing Metric α (-Antigrav / 0 Flat / +BH)',
    lblDisk: 'Accretion Disk & Doppler Beaming',
    lblTime: 'Time Warp (Mitaka Speed)',
    lblLabels: 'Astronomical Labels & Orbital Rings',
    lblOrbit: 'Gentle Auto-Orbit Camera',
    shortcuts: 'Drag: 360° Orbit · Scroll: Zoom · <kbd>C</kbd> Auto Tour · <kbd>G</kbd> Antigravity · <kbd>1</kbd>–<kbd>5</kbd> Warp · <kbd>H</kbd> Cinema',
    w0: '🌍 Earth Orbit',
    w1: '☀️ Solar System',
    w2: '🕳️ Black Hole',
    w3: '🌌 Milky Way',
    w4: '🕸️ Cosmic Web',
    regions: [
      {
        name: 'Earth Orbit',
        title: '🌍 Earth Orbit (12,742 km)',
        desc: 'Real-time ray-traced sphere mapped with a Nano Banana 3 equirectangular satellite texture: Rayleigh atmospheric limb glow, ocean sun specular, procedural night city lights, and orbiting Moon.',
      },
      {
        name: 'Solar System',
        title: '☀️ Solar System (~5.2 AU / 43 light-min)',
        desc: 'Logarithmic Mitaka solar view featuring an animated plasma Sun, inner terrestrial worlds, Earth, Mars, Jupiter (NB3 Great Red Spot texture), and ringed Saturn with orbital ellipses.',
      },
      {
        name: 'Sagittarius A* (Black Hole)',
        title: '🕳️ Supermassive Black Hole (GR Raymarching)',
        desc: 'Integrates curved photon geodesics a = -(3/2)α h² r / |r|⁵ live per pixel — bending Nano Banana 3\'s Milky Way into an Einstein Ring with relativistic Doppler beaming. Toggle ANTIGRAVITY to flip α < 0!',
      },
      {
        name: 'Milky Way Galaxy',
        title: '🌌 Milky Way Galaxy (105,700 ly)',
        desc: '80,000 GPU point-cloud stars sculpted into 4 logarithmic spiral arms and a warm golden galactic bar, pinning our Solar System 26,000 ly out on the Orion Spur.',
      },
      {
        name: 'Cosmic Web (13.8 Gly)',
        title: '🕸️ Observable Cosmic Web (13.8 Billion ly)',
        desc: 'Superclusters of galaxies woven along dark-matter filaments across 18 orders of magnitude of continuous logarithmic Mitaka navigation.',
      },
    ],
  },
};

// ==================== STATE ====================
const state = {
  lang: 'ja',
  logScale: 2.0,       // Start at the breathtaking Black Hole!
  targetScale: 2.0,
  yaw: 0.35,
  pitch: 0.24,
  targetYaw: 0.35,
  targetPitch: 0.24,
  alpha: 1.0,          // +1.0 = GR Black Hole, -0.85 = Antigravity Repulsive Lens
  targetAlpha: 1.0,
  antigravity: false,
  diskIntensity: 1.15,
  timeSpeed: 1.0,
  simTime: 0.0,
  showLabels: true,
  autoOrbit: true,
  hudHidden: false,
  dragging: false,
  lastX: 0,
  lastY: 0,
  panelOpen: true,
  ultraQuality: false, // Default: OBS-friendly 60fps mode (huge GPU headroom!)
  tourActive: false,
  tourElapsed: 0,
  recording: false,
};

// ==================== PROCEDURAL COSMIC WEB AUDIO ====================
class CosmicSoundscape {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.master = null;
    this.subGain = null;
    this.padGain = null;
    this.shimmerGain = null;
    this.filter = null;
  }

  toggle() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.0;
      this.master.connect(this.ctx.destination);

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 480;
      this.filter.connect(this.master);

      // Deep relativistic sub-organ chord (D1 + A1 + D2)
      this.subGain = this.ctx.createGain();
      this.subGain.gain.value = 0.14;
      this.subGain.connect(this.filter);
      [36.71, 55.0, 73.42].forEach((f, i) => {
        const o = this.ctx.createOscillator();
        o.type = i === 0 ? 'sine' : 'sawtooth';
        o.frequency.value = f;
        const g = this.ctx.createGain();
        g.gain.value = i === 0 ? 0.55 : 0.15;
        o.connect(g); g.connect(this.subGain);
        o.start();
      });

      // Ethereal orbital pad (A3, D4, F#4, A4)
      this.padGain = this.ctx.createGain();
      this.padGain.gain.value = 0.08;
      this.padGain.connect(this.filter);
      [220.0, 293.66, 369.99, 440.0].forEach((f, i) => {
        const o = this.ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.value = f * (1 + (i - 1.5) * 0.002);
        const g = this.ctx.createGain();
        g.gain.value = 0.22;
        o.connect(g); g.connect(this.padGain);
        o.start();
      });

      // Cosmic web high shimmer
      this.shimmerGain = this.ctx.createGain();
      this.shimmerGain.gain.value = 0.02;
      this.shimmerGain.connect(this.master);
      [587.33, 880.0].forEach((f) => {
        const o = this.ctx.createOscillator();
        o.type = 'sine';
        o.frequency.value = f;
        const g = this.ctx.createGain();
        g.gain.value = 0.15;
        o.connect(g); g.connect(this.shimmerGain);
        o.start();
      });
    }
    this.enabled = !this.enabled;
    if (this.enabled && this.ctx.state === 'suspended') this.ctx.resume();
    this.master.gain.setTargetAtTime(this.enabled ? 0.55 : 0.0, this.ctx.currentTime, 0.25);
    return this.enabled;
  }

  update(logScale, alpha) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    // Peak deep sub rumble at Black Hole (logScale ~ 2.0)
    const bhProx = Math.exp(-Math.pow((logScale - 2.0) / 0.65, 2));
    const webProx = Math.max(0, (logScale - 2.6) / 1.4);
    const agBoost = alpha < 0 ? Math.abs(alpha) : 0;

    this.subGain.gain.setTargetAtTime(0.08 + bhProx * 0.22, now, 0.15);
    this.padGain.gain.setTargetAtTime(0.11 + (1 - bhProx) * 0.06, now, 0.15);
    this.shimmerGain.gain.setTargetAtTime(0.015 + webProx * 0.07 + agBoost * 0.08, now, 0.15);
    this.filter.frequency.setTargetAtTime(360 + (1 - bhProx) * 320 + agBoost * 950, now, 0.18);
  }

  playFlip(isAntigrav) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(isAntigrav ? 140 : 620, now);
    o.frequency.exponentialRampToValueAtTime(isAntigrav ? 780 : 120, now + 0.42);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    o.connect(g); g.connect(this.master);
    o.start(now); o.stop(now + 0.5);
  }
}

const sound = new CosmicSoundscape();

// ==================== WEBGL2 SETUP ====================
const canvas = document.getElementById('cosmosCanvas');
const overlay = document.getElementById('overlayCanvas');
const oCtx = overlay.getContext('2d');
const gl = canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance' });

function compile(type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(s));
  }
  return s;
}

function linkProgram(vs, fs) {
  const p = gl.createProgram();
  gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
  gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p));
  }
  return p;
}

// ==================== PASS 1: FULL-SCREEN COSMOS & BLACK HOLE RAYMARCHER ====================
const QUAD_VS = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const COSMOS_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uEarthTex;
uniform sampler2D uEarthMask;
uniform sampler2D uJupiterTex;
uniform sampler2D uSkyTex;

uniform vec2 uRes;
uniform float uTime;
uniform float uLogScale;      // 0: Earth, 1: Solar, 2: Black Hole, 3: Milky Way, 4: Cosmic Web
uniform float uYaw;
uniform float uPitch;
uniform float uAlpha;         // +1.0 Gravity BH, 0.0 Flat, -0.85 Antigravity Repulsive Lens
uniform float uDiskIntensity;
uniform float uShowOrbits;
uniform int uMaxSteps;

const float PI = 3.14159265359;

// Fast 3D hash & smooth value noise for volumetric accretion disk & sun plasma
float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
        mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
        mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y), f.z);
}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.54;
  for (int i = 0; i < 3; i++) {
    v += a * noise3(p);
    p = p * 2.09 + vec3(13.1, 7.7, 5.3);
    a *= 0.48;
  }
  return v;
}

vec2 dirToEquirect(vec3 d) {
  float u = atan(d.z, d.x) / (2.0 * PI) + 0.5;
  float v = 0.5 - asin(clamp(d.y, -1.0, 1.0)) / PI;
  return vec2(u, v);
}

vec3 sampleSky(vec3 rd) {
  // Tilt galactic plane slightly for majestic cinema framing
  float c = 0.94, s = 0.34;
  vec3 d = vec3(rd.x, rd.y * c - rd.z * s, rd.y * s + rd.z * c);
  vec2 uv = dirToEquirect(normalize(d));
  vec3 sky = texture(uSkyTex, uv).rgb;
  // Subtle crisp enhancement so stars pop during Einstein Ring lensing
  return pow(sky, vec3(1.12)) * 1.18;
}

// Ray-sphere intersection returning (tNear, tFar), tNear < 0 if miss
vec2 intersectSphere(vec3 ro, vec3 rd, vec3 center, float radius) {
  vec3 oc = ro - center;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - radius * radius;
  float h = b * b - c;
  if (h < 0.0) return vec2(-1.0);
  h = sqrt(h);
  return vec2(-b - h, -b + h);
}

// ==================== SCALE 0: EARTH & MOON ====================
vec3 renderEarth(vec3 ro, vec3 rd, float weight, inout vec3 bg) {
  if (weight < 0.005) return vec3(0.0);
  // Subtle smooth zoom scale inside [0..0.9]
  float zoom = mix(1.0, 0.22, clamp(uLogScale, 0.0, 1.0));
  float earthR = 1.0 * zoom;
  vec3 sunDir = normalize(vec3(0.85, 0.26, 0.45));

  vec3 col = vec3(0.0);
  float hitAlpha = 0.0;

  // Orbiting Moon
  float moonAng = uTime * 0.22 + 1.1;
  vec3 moonPos = vec3(cos(moonAng) * 2.55 * zoom, 0.25 * zoom, sin(moonAng) * 2.55 * zoom);
  float moonR = 0.24 * zoom;
  vec2 mHit = intersectSphere(ro, rd, moonPos, moonR);

  vec2 eHit = intersectSphere(ro, rd, vec3(0.0), earthR);
  float atmR = earthR * 1.055;
  vec2 aHit = intersectSphere(ro, rd, vec3(0.0), atmR);

  // Outer Rayleigh atmospheric halo
  if (aHit.x > 0.0 && eHit.x < 0.0) {
    vec3 pMid = ro + rd * (0.5 * (aHit.x + aHit.y));
    float rim = 1.0 - clamp((length(pMid) - earthR) / (atmR - earthR), 0.0, 1.0);
    float sunSide = smoothstep(-0.3, 0.6, dot(normalize(pMid), sunDir));
    bg += vec3(0.22, 0.58, 1.0) * pow(rim, 2.6) * (0.18 + 0.95 * sunSide) * weight;
  }

  // Earth surface
  if (eHit.x > 0.0 && (mHit.x < 0.0 || eHit.x < mHit.x)) {
    vec3 p = ro + rd * eHit.x;
    vec3 N = normalize(p);
    // Rotate Earth gently around Y
    float rot = uTime * 0.085 - 2.3; // Start facing Japan & Pacific!
    float cr = cos(rot), sr = sin(rot);
    vec3 nRot = vec3(N.x * cr - N.z * sr, N.y, N.x * sr + N.z * cr);
    vec2 uv = dirToEquirect(nRot);

    vec3 albedo = texture(uEarthTex, uv).rgb;
    vec3 mask = texture(uEarthMask, uv).rgb; // R=ocean, G=cloud, B=city
    float ndl = dot(N, sunDir);
    float dayFactor = smoothstep(-0.14, 0.22, ndl);

    // Ocean specular glint
    vec3 V = -rd;
    vec3 H = normalize(sunDir + V);
    float oceanSpec = pow(max(dot(N, H), 0.0), 42.0) * mask.r * 0.85 * max(ndl, 0.0);

    // Procedural twinkling night city lights strictly on temperate continents (mask.b)
    float cityGrid = smoothstep(0.58, 0.92, fbm(nRot * 28.0)) * smoothstep(0.45, 0.85, noise3(nRot * 115.0));
    vec3 nightLights = vec3(1.0, 0.76, 0.36) * cityGrid * mask.b * (1.0 - dayFactor) * 1.45;

    // Warm sunset band along terminator
    float twilight = exp(-pow((ndl + 0.02) / 0.13, 2.0));
    vec3 sunsetTint = vec3(1.0, 0.42, 0.16) * twilight * 0.28;

    // Fresnel blue atmospheric rim scattering
    float fres = pow(1.0 - max(dot(N, V), 0.0), 3.4);
    vec3 atmoRim = vec3(0.28, 0.66, 1.0) * fres * (0.14 + 0.92 * smoothstep(-0.25, 0.45, ndl));

    col = albedo * (0.04 + 1.12 * max(ndl, 0.0)) + vec3(0.95, 0.97, 1.0) * oceanSpec + nightLights + sunsetTint + atmoRim;
    hitAlpha = 1.0;
  } else if (mHit.x > 0.0) {
    vec3 p = ro + rd * mHit.x;
    vec3 N = normalize(p - moonPos);
    float craters = fbm(N * 7.5) * 0.55 + noise3(N * 24.0) * 0.25;
    float ndl = max(dot(N, sunDir), 0.0);
    col = vec3(0.62, 0.61, 0.59) * (0.62 + 0.55 * craters) * (0.04 + 1.15 * ndl);
    hitAlpha = 1.0;
  }

  bg = mix(bg, col, hitAlpha * weight);
  return col;
}

// ==================== SCALE 1: SOLAR SYSTEM ====================
void renderSolarSystem(vec3 ro, vec3 rd, float weight, inout vec3 col) {
  if (weight < 0.005) return;

  // Center Sun + glowing plasma corona
  float sunR = 0.42;
  vec2 sHit = intersectSphere(ro, rd, vec3(0.0), sunR);
  // Closest distance from ray to origin for volumetric solar corona
  float tClos = max(0.0, -dot(ro, rd));
  float dSun = length(ro + rd * tClos);
  float corona = exp(-dSun * 2.2) * 0.9 + exp(-dSun * 6.5) * 1.4;
  col += vec3(1.0, 0.68, 0.28) * corona * weight;

  float nearestT = 1e6;
  vec3 hitCol = vec3(0.0);
  float hitMask = 0.0;

  if (sHit.x > 0.0) {
    vec3 p = ro + rd * sHit.x;
    vec3 N = normalize(p);
    float gran = fbm(N * 5.0 + vec3(uTime * 0.25, 0.0, 0.0));
    float limb = pow(max(dot(N, -rd), 0.0), 0.45);
    hitCol = mix(vec3(1.0, 0.35, 0.05), vec3(1.0, 0.96, 0.78), clamp(gran * 0.8 + limb * 0.65, 0.0, 1.0)) * 1.45;
    nearestT = sHit.x;
    hitMask = 1.0;
  }

  // Mitaka orbital rings on ecliptic plane y = 0
  if (uShowOrbits > 0.5 && abs(rd.y) > 0.001) {
    float tPlane = -ro.y / rd.y;
    if (tPlane > 0.0 && tPlane < nearestT) {
      vec3 pp = ro + rd * tPlane;
      float r = length(pp.xz);
      float radii[6] = float[6](0.78, 1.12, 1.52, 1.95, 2.72, 3.65);
      for (int i = 0; i < 6; i++) {
        float ring = smoothstep(0.018, 0.003, abs(r - radii[i]));
        vec3 rc = (i == 2) ? vec3(0.2, 0.82, 1.0) : vec3(0.45, 0.62, 0.88);
        col += rc * ring * 0.36 * weight;
      }
    }
  }

  // 6 Iconic Planets: Mercury, Venus, Earth (NB3), Mars, Jupiter (NB3), Saturn (with Rings!)
  float pRadii[6] = float[6](0.78, 1.12, 1.52, 1.95, 2.72, 3.65);
  float pSizes[6] = float[6](0.055, 0.085, 0.105, 0.075, 0.23, 0.19);
  float pSpeeds[6] = float[6](1.45, 0.95, 0.65, 0.46, 0.25, 0.16);
  float pPhase[6] = float[6](0.4, 2.1, 0.85, 4.1, 5.2, 2.65);

  for (int i = 0; i < 6; i++) {
    float ang = uTime * pSpeeds[i] + pPhase[i];
    vec3 pPos = vec3(cos(ang) * pRadii[i], 0.0, sin(ang) * pRadii[i]);
    vec2 h = intersectSphere(ro, rd, pPos, pSizes[i]);
    if (h.x > 0.0 && h.x < nearestT) {
      vec3 p = ro + rd * h.x;
      vec3 N = normalize(p - pPos);
      vec3 L = normalize(-pPos);
      float ndl = max(dot(N, L), 0.0);
      vec3 surf = vec3(0.65);
      float rot = uTime * 0.6;
      vec3 nRot = vec3(N.x * cos(rot) - N.z * sin(rot), N.y, N.x * sin(rot) + N.z * cos(rot));
      if (i == 0) surf = vec3(0.62, 0.58, 0.54);
      else if (i == 1) surf = vec3(0.92, 0.78, 0.52);
      else if (i == 2) surf = texture(uEarthTex, dirToEquirect(nRot)).rgb + vec3(0.15, 0.45, 0.9) * pow(1.0 - max(dot(N, -rd), 0.0), 3.0);
      else if (i == 3) surf = vec3(0.84, 0.38, 0.22) * (0.8 + 0.3 * noise3(nRot * 8.0));
      else if (i == 4) surf = texture(uJupiterTex, dirToEquirect(nRot)).rgb;
      else if (i == 5) surf = vec3(0.92, 0.84, 0.65) * (0.85 + 0.18 * sin(nRot.y * 18.0));
      hitCol = surf * (0.08 + 1.25 * ndl);
      nearestT = h.x;
      hitMask = 1.0;
    }

    // Saturn translucent rings
    if (i == 5 && abs(rd.y) > 0.001) {
      float tR = -ro.y / rd.y;
      if (tR > 0.0 && tR < nearestT) {
        vec3 rp = ro + rd * tR - pPos;
        float rr = length(rp.xz);
        if (rr > 0.25 && rr < 0.46) {
          float cassini = smoothstep(0.008, 0.022, abs(rr - 0.365));
          float bands = 0.68 + 0.32 * sin(rr * 95.0);
          float alpha = 0.68 * cassini * bands * smoothstep(0.25, 0.27, rr) * smoothstep(0.46, 0.43, rr);
          col = mix(col, vec3(0.88, 0.81, 0.66) * bands, alpha * weight);
        }
      }
    }
  }

  col = mix(col, hitCol, hitMask * weight);
}

// ==================== SCALE 2: SCHWARZSCHILD BLACK HOLE & ANTIGRAVITY LENS ====================
vec3 renderBlackHole(vec3 ro, vec3 rd) {
  // Integrate null geodesics in Schwarzschild metric:
  //   d2r/dlambda2 = -1.5 * alpha * h^2 * r / |r|^5
  // alpha > 0 -> Gravity (Black Hole shadow + Einstein Ring + warped accretion disk)
  // alpha < 0 -> ANTIGRAVITY (Repulsive exotic-matter lens / radiant cyan white-hole!)
  vec3 pos = ro;
  vec3 vel = normalize(rd);
  float rs = 0.56;
  float hVecLen2 = dot(cross(pos, vel), cross(pos, vel));

  vec3 accumDisk = vec3(0.0);
  float transmittance = 1.0;
  bool absorbed = false;
  float minR = 1e6;

  for (int i = 0; i < 84; i++) {
    if (i >= uMaxSteps) break;
    float r = length(pos);
    minR = min(minR, r);

    // Event Horizon absorption strictly when alpha > 0.05 (positive gravity)
    if (uAlpha > 0.05 && r < rs * (0.65 + 0.35 * clamp(uAlpha, 0.0, 1.4))) {
      absorbed = true;
      break;
    }
    // Antigravity repulsive core glow when alpha < -0.05
    if (uAlpha < -0.05 && r < rs * 1.15) {
      float coreGlow = exp(-pow(r / (rs * 0.72), 2.0)) * abs(uAlpha);
      accumDisk += vec3(0.25, 0.92, 1.0) * coreGlow * 0.16 * transmittance;
    }
    if (r > 15.0) break;

    // Adaptive step size: slightly wider in 60fps OBS mode for 3x faster frames
    float stepScale = uMaxSteps < 60 ? 0.105 : 0.078;
    float stepLen = clamp(r * stepScale, uMaxSteps < 60 ? 0.042 : 0.030, 0.50);
    float r2 = r * r;
    float r5 = r2 * r2 * r + 0.002;
    vec3 acc = -1.5 * uAlpha * hVecLen2 * pos / r5;

    vec3 prevPos = pos;
    vel = normalize(vel + acc * stepLen);
    pos += vel * stepLen;

    // Volumetric Equatorial Accretion Disk intersection & emission (r in [0.95 .. 3.45])
    if (uDiskIntensity > 0.01) {
      float diskMin = rs * 1.65;
      float diskMax = rs * 6.4;
      float rXZ = length(pos.xz);
      float thickness = 0.085 + 0.045 * smoothstep(diskMin, diskMax, rXZ);

      if (abs(pos.y) < thickness * 2.5 && rXZ > diskMin * 0.85 && rXZ < diskMax) {
        float yProfile = exp(-pow(pos.y / thickness, 2.0));
        float rNorm = clamp((rXZ - diskMin) / (diskMax - diskMin), 0.0, 1.0);
        float radialEnv = smoothstep(0.0, 0.09, rNorm) * pow(1.0 - rNorm, 1.35);

        // Differential Keplerian shear rotation (flips swirl direction in Antigravity!)
        float swirlSign = uAlpha >= 0.0 ? 1.0 : -1.0;
        float omega = swirlSign * (1.85 / pow(max(rXZ, 0.5), 1.25));
        float theta = atan(pos.z, pos.x) + uTime * omega * 0.55;
        vec3 sampleCoord = vec3(cos(theta) * rXZ * 1.9, pos.y * 4.5, sin(theta) * rXZ * 1.9);
        float turb = fbm(sampleCoord + vec3(rXZ * 2.6 - uTime * 0.35 * swirlSign, 0.0, 0.0));
        float rings = 0.55 + 0.45 * sin(rXZ * 16.0 - turb * 4.2);
        float density = yProfile * radialEnv * (0.28 + 0.92 * turb * rings);

        // Relativistic Doppler Beaming: approaching gas boosts & blue-shifts!
        vec3 tangentDir = normalize(vec3(-pos.z, 0.0, pos.x)) * swirlSign;
        float beta = 0.46 / sqrt(max(rXZ / diskMin, 1.0));
        float doppler = dot(tangentDir, -vel); // +1 approaching, -1 receding
        float boost = pow(clamp(1.0 + beta * doppler, 0.35, 1.85), 2.4);

        // Temperature color ramp: Inner white-gold -> mid fiery orange -> outer crimson
        // In ANTIGRAVITY mode (alpha < 0): shifts to exotic plasma cyan-violet-white!
        vec3 gravCol = mix(
          mix(vec3(1.0, 0.96, 0.88), vec3(1.0, 0.56, 0.16), smoothstep(0.0, 0.42, rNorm)),
          vec3(0.62, 0.12, 0.06),
          smoothstep(0.38, 1.0, rNorm)
        );
        // Doppler blue-white tint on approaching edge
        gravCol = mix(gravCol, vec3(0.76, 0.90, 1.0), clamp(doppler * 0.42, 0.0, 0.48));

        vec3 antiCol = mix(
          mix(vec3(0.92, 1.0, 1.0), vec3(0.16, 0.85, 1.0), smoothstep(0.0, 0.45, rNorm)),
          vec3(0.58, 0.24, 0.98),
          smoothstep(0.4, 1.0, rNorm)
        );
        float agBlend = smoothstep(0.1, -0.35, uAlpha);
        vec3 diskCol = mix(gravCol, antiCol, agBlend);

        float alphaStep = density * stepLen * 1.45;
        accumDisk += diskCol * density * boost * uDiskIntensity * stepLen * 2.9 * transmittance;
        transmittance *= exp(-alphaStep * 0.85);
        if (transmittance < 0.02) break;
      }
    }
  }

  // Sample lensed Nano Banana 3 Milky Way Skybox along final curved ray direction!
  vec3 bg = absorbed ? vec3(0.0) : sampleSky(vel);

  // Crisp Einstein Photon Ring glow right around critical impact parameter (r_photon = 1.5 rs)
  if (uAlpha > 0.15) {
    float photonRing = exp(-pow((minR - rs * 1.48) / 0.095, 2.0)) * clamp(uAlpha, 0.0, 1.2);
    accumDisk += vec3(1.0, 0.86, 0.62) * photonRing * 0.48 * uDiskIntensity;
  } else if (uAlpha < -0.15) {
    // Repulsive antigravity caustic ring
    float antiRing = exp(-pow((minR - rs * 1.75) / 0.22, 2.0)) * abs(uAlpha);
    accumDisk += vec3(0.28, 0.92, 1.0) * antiRing * 0.65;
  }

  return bg * transmittance + accumDisk;
}

// ==================== SCALE 3 & 4: VOLUMETRIC GALACTIC CORE & COSMIC WEB GLOW ====================
vec3 renderCosmicBackdrop(vec3 rd, float galaxyW, float webW) {
  vec3 c = vec3(0.0);
  if (galaxyW > 0.01) {
    // Warm volumetric galactic glow behind the 80,000 GPU spiral stars
    float plane = exp(-pow(rd.y * 5.2, 2.0));
    float bulge = exp(-length(rd.xz - vec2(0.0, -1.0)) * 2.5);
    c += vec3(0.12, 0.16, 0.30) * plane * 0.25 * galaxyW;
  }
  if (webW > 0.01) {
    // Volumetric deep-space Cosmic Web filament nebula glow
    float n1 = fbm(rd * 3.8 + vec3(0.0, uTime * 0.012, 0.0));
    float n2 = fbm(rd * 7.6 - vec3(uTime * 0.01, 2.1, 1.4));
    float fil = pow(clamp(1.0 - abs(n1 - 0.5) * 3.8, 0.0, 1.0), 3.0);
    float fil2 = pow(clamp(1.0 - abs(n2 - 0.5) * 4.2, 0.0, 1.0), 3.5);
    c += (vec3(0.32, 0.16, 0.62) * fil + vec3(0.12, 0.65, 0.95) * fil2) * 0.55 * webW;
  }
  return c;
}

void main() {
  vec2 ndc = (vUv * 2.0 - 1.0) * vec2(uRes.x / uRes.y, 1.0);

  // Orbiting camera around origin
  float camDist = mix(3.15, 4.9, smoothstep(0.0, 1.0, uLogScale));
  camDist = mix(camDist, 5.1, smoothstep(1.0, 2.0, uLogScale));
  vec3 ro = vec3(
    camDist * cos(uPitch) * sin(uYaw),
    camDist * sin(uPitch),
    camDist * cos(uPitch) * cos(uYaw)
  );
  vec3 forward = normalize(-ro);
  vec3 right = normalize(cross(forward, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, forward);
  vec3 rd = normalize(forward * 1.55 + right * ndc.x + up * ndc.y);

  // Smooth Gaussian blend weights for the 5 Mitaka scale tiers
  float wEarth  = exp(-pow((uLogScale - 0.0) / 0.42, 2.0));
  float wSolar  = exp(-pow((uLogScale - 1.0) / 0.42, 2.0));
  float wBH     = exp(-pow((uLogScale - 2.0) / 0.45, 2.0));
  float wGalaxy = exp(-pow((uLogScale - 3.0) / 0.55, 2.0));
  float wWeb    = smoothstep(3.15, 3.95, uLogScale);

  vec3 col = sampleSky(rd);

  // Blend in Black Hole raymarching smoothly when near scale 2.0
  if (wBH > 0.015) {
    vec3 bhCol = renderBlackHole(ro, rd);
    col = mix(col, bhCol, clamp(wBH * 1.15, 0.0, 1.0));
  }

  // Earth & Moon (scale 0)
  renderEarth(ro, rd, wEarth, col);

  // Solar System (scale 1)
  renderSolarSystem(ro, rd, wSolar, col);

  // Galactic & Cosmic Web volumetric backdrop (scales 3 & 4)
  col += renderCosmicBackdrop(rd, wGalaxy, wWeb);

  // ACES Filmic Tone Mapping for vibrant HDR space highlights
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  fragColor = vec4(col, 1.0);
}`;

// ==================== PASS 2: 80,000 GPU STARS (MILKY WAY <-> COSMIC WEB) ====================
const STAR_VS = `#version 300 es
in vec3 aGalaxyPos;
in vec3 aWebPos;
in vec3 aColor;
in float aSize;

uniform mat4 uViewProj;
uniform float uTime;
uniform float uLogScale;
uniform float uAlpha;

out vec3 vColor;
out float vAlpha;

void main() {
  float wGal = exp(-pow((uLogScale - 3.0) / 0.48, 2.0));
  float wWeb = smoothstep(3.05, 3.85, uLogScale);
  float totalW = clamp(wGal + wWeb, 0.0, 1.0);

  // Differential rotation of the Milky Way spiral arms
  float r = length(aGalaxyPos.xz);
  float rotAng = uTime * (0.14 / (0.45 + r * 0.45)) * (uAlpha >= 0.0 ? 1.0 : -1.0);
  float c = cos(rotAng), s = sin(rotAng);
  vec3 gPos = vec3(
    aGalaxyPos.x * c - aGalaxyPos.z * s,
    aGalaxyPos.y,
    aGalaxyPos.x * s + aGalaxyPos.z * c
  );

  // Scale zoom effect as user travels across logScale 2.5 -> 4.0
  float morph = smoothstep(3.15, 3.82, uLogScale);
  float zoomGal = pow(2.8, 3.0 - uLogScale);
  float zoomWeb = pow(2.2, 4.0 - uLogScale);
  vec3 pos = mix(gPos * clamp(zoomGal, 0.25, 3.5), aWebPos * clamp(zoomWeb, 0.55, 2.2), morph);

  vec4 clip = uViewProj * vec4(pos, 1.0);
  gl_Position = clip;
  float dist = max(clip.w, 0.5);
  gl_PointSize = clamp((aSize * 22.0) / dist, 1.0, 7.5) * totalW;

  // Shift palette subtly toward purple-cyan supercluster glow in Cosmic Web & Antigravity
  vec3 webTint = mix(aColor, vec3(0.55, 0.72, 1.0), 0.45);
  vColor = mix(aColor, webTint, morph);
  if (uAlpha < -0.1) {
    vColor = mix(vColor, vec3(0.32, 0.94, 1.0), clamp(abs(uAlpha) * 0.55, 0.0, 0.55));
  }
  vAlpha = totalW * smoothstep(0.05, 0.45, totalW);
}`;

const STAR_FS = `#version 300 es
precision mediump float;
in vec3 vColor;
in float vAlpha;
out vec4 fragColor;
void main() {
  if (vAlpha < 0.01) discard;
  vec2 p = gl_PointCoord - 0.5;
  float d = dot(p, p);
  if (d > 0.25) discard;
  float glow = exp(-d * 18.0);
  fragColor = vec4(vColor * glow * 1.15, glow * vAlpha * 0.85);
}`;

const cosmosProg = linkProgram(QUAD_VS, COSMOS_FS);
const starProg = linkProgram(STAR_VS, STAR_FS);

// Fullscreen quad VAO
const quadVao = gl.createVertexArray();
gl.bindVertexArray(quadVao);
const quadBuf = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
const qLoc = gl.getAttribLocation(cosmosProg, 'aPos');
gl.enableVertexAttribArray(qLoc);
gl.vertexAttribPointer(qLoc, 2, gl.FLOAT, false, 0, 0);

// Generate 80,000 procedural Milky Way stars + 3D Cosmic Web supercluster filaments!
const NUM_STARS = 80000;
function buildStarCloud() {
  const galPos = new Float32Array(NUM_STARS * 3);
  const webPos = new Float32Array(NUM_STARS * 3);
  const colors = new Float32Array(NUM_STARS * 3);
  const sizes = new Float32Array(NUM_STARS);

  // Seeded PRNG for deterministic reproducible cosmos
  let seed = 421337;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const gauss = () => (rand() + rand() + rand() - 1.5) * 1.15;

  // Cosmic Web nodes (28 supercluster hubs connected by dark-matter filaments!)
  const nodes = [];
  for (let n = 0; n < 28; n++) {
    nodes.push([(rand() - 0.5) * 6.8, (rand() - 0.5) * 4.8, (rand() - 0.5) * 6.8]);
  }
  const edges = [];
  for (let a = 0; a < nodes.length; a++) {
    // Connect each node to its 3 nearest neighbors to form a crisp cosmic web!
    const dists = [];
    for (let b = 0; b < nodes.length; b++) {
      if (a === b) continue;
      const d = Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1], nodes[a][2] - nodes[b][2]);
      dists.push([d, b]);
    }
    dists.sort((x, y) => x[0] - y[0]);
    for (let k = 0; k < 3; k++) edges.push([a, dists[k][1]]);
  }

  for (let i = 0; i < NUM_STARS; i++) {
    // 1. Milky Way 4-arm barred spiral + central golden bulge
    const isBulge = rand() < 0.22;
    let gx, gy, gz, cr, cg, cb;
    if (isBulge) {
      const r = Math.pow(rand(), 1.8) * 0.95;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      gx = r * Math.sin(ph) * Math.cos(th) * 1.35; // Galactic bar
      gy = r * Math.cos(ph) * 0.36;
      gz = r * Math.sin(ph) * Math.sin(th) * 0.72;
      cr = 1.0; cg = 0.82 + rand() * 0.14; cb = 0.56 + rand() * 0.18;
    } else {
      const arm = i % 4;
      const r = 0.35 + Math.pow(rand(), 0.78) * 3.1;
      const spiralAng = r * 2.15 + arm * (Math.PI * 0.5);
      const scatter = gauss() * (0.14 + r * 0.11);
      gx = Math.cos(spiralAng + scatter) * r;
      gz = Math.sin(spiralAng + scatter) * r;
      gy = gauss() * (0.06 + 0.12 * Math.exp(-r * 0.8));

      const hot = rand();
      if (hot < 0.35) { cr = 0.55; cg = 0.78; cb = 1.0; }       // Blue O/B arm stars
      else if (hot < 0.72) { cr = 0.95; cg = 0.96; cb = 1.0; }  // White A/F stars
      else if (hot < 0.92) { cr = 1.0; cg = 0.82; cb = 0.52; }  // Gold G/K stars
      else { cr = 1.0; cg = 0.42; cb = 0.62; }                  // Rose H-II nebulae knots
    }
    galPos[i * 3] = gx; galPos[i * 3 + 1] = gy; galPos[i * 3 + 2] = gz;
    colors[i * 3] = cr; colors[i * 3 + 1] = cg; colors[i * 3 + 2] = cb;
    sizes[i] = 0.75 + Math.pow(rand(), 3.0) * 2.2;

    // 2. Cosmic Web supercluster filament position
    if (rand() < 0.86) {
      const e = edges[i % edges.length];
      const A = nodes[e[0]], B = nodes[e[1]];
      const t = rand();
      const spread = 0.14 + 0.24 * Math.sin(t * Math.PI);
      webPos[i * 3] = A[0] + (B[0] - A[0]) * t + gauss() * spread;
      webPos[i * 3 + 1] = A[1] + (B[1] - A[1]) * t + gauss() * spread;
      webPos[i * 3 + 2] = A[2] + (B[2] - A[2]) * t + gauss() * spread;
    } else {
      // Field void galaxies
      webPos[i * 3] = (rand() - 0.5) * 8.0;
      webPos[i * 3 + 1] = (rand() - 0.5) * 6.0;
      webPos[i * 3 + 2] = (rand() - 0.5) * 8.0;
    }
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const attach = (name, data, size) => {
    const loc = gl.getAttribLocation(starProg, name);
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  };
  attach('aGalaxyPos', galPos, 3);
  attach('aWebPos', webPos, 3);
  attach('aColor', colors, 3);
  attach('aSize', sizes, 1);
  return vao;
}

const starVao = buildStarCloud();

// Uniform locations
const cu = {};
['uEarthTex', 'uEarthMask', 'uJupiterTex', 'uSkyTex', 'uRes', 'uTime', 'uLogScale', 'uYaw', 'uPitch', 'uAlpha', 'uDiskIntensity', 'uShowOrbits', 'uMaxSteps']
  .forEach((n) => { cu[n] = gl.getUniformLocation(cosmosProg, n); });
const su = {};
['uViewProj', 'uTime', 'uLogScale', 'uAlpha']
  .forEach((n) => { su[n] = gl.getUniformLocation(starProg, n); });

function loadTex(url, unit) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      resolve(tex);
    };
    img.onerror = reject;
    img.src = url;
  });
}

// ==================== MINIMAL 3D MATRIX MATH (ZERO DEPS) ====================
function mat4Perspective(fovY, aspect, near, far) {
  const f = 1.0 / Math.tan(fovY * 0.5);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function mat4LookAt(eye, target, up) {
  let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
  let zl = Math.hypot(zx, zy, zz); zx /= zl; zy /= zl; zz /= zl;
  let xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
  let xl = Math.hypot(xx, xy, xz); xx /= xl; xy /= xl; xz /= xl;
  const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  return new Float32Array([
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1,
  ]);
}

function mat4Mul(a, b) {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] =
        a[0 * 4 + r] * b[c * 4 + 0] +
        a[1 * 4 + r] * b[c * 4 + 1] +
        a[2 * 4 + r] * b[c * 4 + 2] +
        a[3 * 4 + r] * b[c * 4 + 3];
    }
  }
  return out;
}

function projectPoint(pos3, vp, w, h) {
  const x = vp[0] * pos3[0] + vp[4] * pos3[1] + vp[8] * pos3[2] + vp[12];
  const y = vp[1] * pos3[0] + vp[5] * pos3[1] + vp[9] * pos3[2] + vp[13];
  const wClip = vp[3] * pos3[0] + vp[7] * pos3[1] + vp[11] * pos3[2] + vp[15];
  if (wClip <= 0.1) return null;
  return [(x / wClip * 0.5 + 0.5) * w, (0.5 - y / wClip * 0.5) * h];
}

// ==================== MITAKA ASTRONOMICAL LABELS OVERLAY ====================
function drawLabels(vp, w, h) {
  oCtx.clearRect(0, 0, w, h);
  if (!state.showLabels || state.hudHidden) return;

  const isEn = state.lang === 'en';
  const s = state.logScale;
  const drawTag = (pos3, label, color = '#22d3ee', alpha = 1.0) => {
    if (alpha < 0.05) return;
    const p = projectPoint(pos3, vp, w, h);
    if (!p || p[0] < 20 || p[0] > w - 20 || p[1] < 60 || p[1] > h - 110) return;
    oCtx.save();
    oCtx.globalAlpha = alpha;
    oCtx.strokeStyle = color;
    oCtx.lineWidth = 1.2;
    oCtx.beginPath();
    oCtx.arc(p[0], p[1], 4.5, 0, Math.PI * 2);
    oCtx.stroke();
    oCtx.beginPath();
    oCtx.moveTo(p[0] + 6, p[1] - 4);
    oCtx.lineTo(p[0] + 18, p[1] - 14);
    oCtx.stroke();

    oCtx.font = '700 12px ui-monospace, SFMono-Regular, Menlo, sans-serif';
    oCtx.fillStyle = 'rgba(6, 11, 22, 0.72)';
    const tw = oCtx.measureText(label).width;
    oCtx.fillRect(p[0] + 18, p[1] - 26, tw + 12, 20);
    oCtx.fillStyle = color;
    oCtx.fillText(label, p[0] + 24, p[1] - 12);
    oCtx.restore();
  };

  // Scale 0: Earth & Moon
  const wE = Math.exp(-Math.pow((s - 0.0) / 0.35, 2));
  if (wE > 0.08) {
    const moonAng = state.simTime * 0.22 + 1.1;
    drawTag([0, 1.05, 0], isEn ? 'EARTH · 12,742 km' : '地球 · 直径 12,742 km', '#38bdf8', wE);
    drawTag([Math.cos(moonAng) * 2.55, 0.48, Math.sin(moonAng) * 2.55], isEn ? 'MOON · 384,400 km' : '月 · 38.4万 km', '#cbd5e1', wE);
  }

  // Scale 1: Solar System
  const wS = Math.exp(-Math.pow((s - 1.0) / 0.35, 2));
  if (wS > 0.08) {
    drawTag([0, 0.55, 0], isEn ? 'SUN (G2V)' : '太陽 (G2V)', '#fbbf24', wS);
    const eA = state.simTime * 0.65 + 0.85;
    drawTag([Math.cos(eA) * 1.52, 0.16, Math.sin(eA) * 1.52], isEn ? 'EARTH (1.0 AU)' : '地球 (1.0 AU)', '#22d3ee', wS);
    const jA = state.simTime * 0.25 + 5.2;
    drawTag([Math.cos(jA) * 2.72, 0.28, Math.sin(jA) * 2.72], isEn ? 'JUPITER (5.2 AU)' : '木星 (5.2 AU)', '#fb923c', wS);
    const sA = state.simTime * 0.16 + 2.65;
    drawTag([Math.cos(sA) * 3.65, 0.26, Math.sin(sA) * 3.65], isEn ? 'SATURN (9.5 AU)' : '土星 (9.5 AU)', '#fde047', wS);
  }

  // Scale 2: Black Hole
  const wB = Math.exp(-Math.pow((s - 2.0) / 0.35, 2));
  if (wB > 0.08) {
    const isAg = state.alpha < -0.1;
    drawTag([0, 0.78, 0], isAg
      ? (isEn ? 'ANTIGRAVITY CORE (α < 0)' : '反重力特異点 (α < 0)')
      : (isEn ? 'EVENT HORIZON (r_s) · Sgr A*' : '事象の地平面 (r_s) · いて座A*'),
      isAg ? '#22d3ee' : '#fbbf24', wB);
    drawTag([2.1, 0.12, 0.3], isEn ? 'RELATIVISTIC ACCRETION DISK' : '降着円盤（ドップラー効果）', '#f97316', wB);
  }

  // Scale 3: Milky Way
  const wG = Math.exp(-Math.pow((s - 3.0) / 0.38, 2));
  if (wG > 0.08) {
    drawTag([0, 0.25, 0], isEn ? 'GALACTIC CORE (Sgr A*)' : '銀河中心（いて座A*）', '#fbbf24', wG);
    drawTag([1.45, 0.08, 0.95], isEn ? 'SOLAR SYSTEM (26,000 ly)' : '太陽系（中心から 2.6万光年）', '#22d3ee', wG);
  }

  // Scale 4: Cosmic Web
  const wW = Math.max(0, Math.min(1, (s - 3.35) / 0.55));
  if (wW > 0.08) {
    drawTag([0, 0.2, 0], isEn ? 'LANIAKEA SUPERCLUSTER' : 'ラニアケア超銀河団', '#c4b5fd', wW);
    drawTag([-2.1, 0.9, 0.4], isEn ? 'DARK MATTER FILAMENT' : 'ダークマター・フィラメント', '#22d3ee', wW);
  }
}

// ==================== SCIENTIFIC TELEMETRY FORMATTER ====================
function updateTelemetry() {
  const s = state.logScale;
  const distEl = document.getElementById('scaleDistVal');
  const lightEl = document.getElementById('lightTimeVal');
  const regEl = document.getElementById('regionNameVal');

  // Continuous scientific distance mapping from 10^4 km (Earth) to 1.38e10 ly (Cosmic Web)
  if (s < 0.65) {
    const km = 12742 * Math.pow(35, s / 0.65);
    distEl.textContent = km < 1e6 ? `${Math.round(km).toLocaleString()} km` : `${(km / 1e6).toFixed(2)}M km`;
    lightEl.textContent = `${(km / 299792.458).toFixed(2)} sec`;
  } else if (s < 1.55) {
    const au = 0.05 * Math.pow(300, (s - 0.65) / 0.9);
    distEl.textContent = `${au.toFixed(2)} AU`;
    lightEl.textContent = `${(au * 8.317).toFixed(1)} min`;
  } else if (s < 2.5) {
    const rM = 1.2e7 * Math.pow(10, Math.abs(s - 2.0) * 3.5);
    distEl.textContent = `r_s ≈ ${(rM / 1e6).toFixed(1)}M km`;
    lightEl.textContent = state.lang === 'en' ? '26,000 ly away' : '地球から 2.6万光年';
  } else if (s < 3.45) {
    const ly = 26000 * Math.pow(25, Math.max(0, s - 2.5));
    distEl.textContent = ly < 1e6 ? `${Math.round(ly).toLocaleString()} ly` : `${(ly / 1e6).toFixed(2)} Mly`;
    lightEl.textContent = ly < 1e6 ? `${Math.round(ly / 1000)}k yr` : `${(ly / 1e6).toFixed(1)}M yr`;
  } else {
    const gly = 0.12 * Math.pow(115, (s - 3.45) / 0.55);
    distEl.textContent = `${Math.min(13.8, gly).toFixed(2)} Gly`;
    lightEl.textContent = `${Math.min(13.8, gly).toFixed(1)}B yr`;
  }

  const idx = Math.max(0, Math.min(4, Math.round(s)));
  const info = I18N[state.lang].regions[idx];
  regEl.textContent = info.name;
  document.getElementById('infoTitle').textContent = info.title;
  document.getElementById('infoDesc').textContent = info.desc;

  document.querySelectorAll('.warp-btn').forEach((btn) => {
    btn.classList.toggle('active', Math.round(Number(btn.dataset.target)) === idx);
  });

  // Update Metric Badge
  const mb = document.getElementById('metricBadge');
  if (state.alpha < -0.08) {
    mb.className = 'badge badge-antigrav';
    mb.textContent = `⚡ METRIC α = ${state.alpha.toFixed(2)} (ANTIGRAVITY)`;
  } else if (Math.abs(state.alpha) <= 0.08) {
    mb.className = 'badge badge-muted';
    mb.textContent = `METRIC α = 0.00 (FLAT SPACE)`;
  } else {
    mb.className = 'badge badge-amber';
    mb.textContent = `METRIC α = +${state.alpha.toFixed(2)} (GRAVITY BH)`;
  }
}

// ==================== UI & EVENTS ====================
function applyLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    if (dict[k] !== undefined) el.innerHTML = dict[k];
  });
  document.getElementById('audioBtn').innerHTML = `${sound.enabled ? '🔊' : '🔇'} <span>${sound.enabled ? dict.audioOn : dict.audioOff}</span>`;
  document.getElementById('tourBtn').innerHTML = `🎬 <span>${state.tourActive ? dict.tourOn : dict.tourOff}</span>`;
  document.getElementById('recBtn').innerHTML = `${state.recording ? '⏹️' : '🔴'} <span>${state.recording ? dict.recOn : dict.recOff}</span>`;
  document.getElementById('antigravBtn').querySelector('[data-i18n]').textContent = state.antigravity ? dict.agBtnOn : dict.agBtnOff;
  document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
  updateTelemetry();
  try { localStorage.setItem('cosmos_lab_lang', lang); } catch (_) {}
}

function setAntigravity(on) {
  state.antigravity = on;
  state.targetAlpha = on ? -0.85 : 1.0;
  // Auto-warp gently toward Black Hole if far away so user sees the dramatic lensing flip!
  if (on && Math.abs(state.logScale - 2.0) > 1.2) {
    state.targetScale = 2.0;
  }
  const btn = document.getElementById('antigravBtn');
  btn.dataset.active = String(on);
  btn.querySelector('[data-i18n]').textContent = on ? I18N[state.lang].agBtnOn : I18N[state.lang].agBtnOff;
  document.getElementById('alphaSlider').value = String(state.targetAlpha);
  document.getElementById('alphaVal').textContent = (state.targetAlpha >= 0 ? '+' : '') + state.targetAlpha.toFixed(2);
  sound.playFlip(on);
}

// Pointer drag orbit & wheel log zoom
canvas.addEventListener('pointerdown', (e) => {
  state.dragging = true;
  state.lastX = e.clientX;
  state.lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (!state.dragging) return;
  const dx = e.clientX - state.lastX;
  const dy = e.clientY - state.lastY;
  state.lastX = e.clientX;
  state.lastY = e.clientY;
  state.targetYaw -= dx * 0.0055;
  state.targetPitch = Math.max(-1.35, Math.min(1.35, state.targetPitch + dy * 0.0055));
});
canvas.addEventListener('pointerup', () => { state.dragging = false; });

canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  state.targetScale = Math.max(0.0, Math.min(4.0, state.targetScale + e.deltaY * 0.00085));
}, { passive: false });

document.getElementById('scaleSlider').addEventListener('input', (e) => {
  state.targetScale = Number(e.target.value);
});
document.querySelectorAll('.warp-btn').forEach((btn) => {
  btn.addEventListener('click', () => { state.targetScale = Number(btn.dataset.target); });
});

document.getElementById('antigravBtn').addEventListener('click', () => setAntigravity(!state.antigravity));

document.getElementById('alphaSlider').addEventListener('input', (e) => {
  const v = Number(e.target.value);
  state.targetAlpha = v;
  state.antigravity = v < -0.15;
  const btn = document.getElementById('antigravBtn');
  btn.dataset.active = String(state.antigravity);
  btn.querySelector('[data-i18n]').textContent = state.antigravity ? I18N[state.lang].agBtnOn : I18N[state.lang].agBtnOff;
  document.getElementById('alphaVal').textContent = (v >= 0 ? '+' : '') + v.toFixed(2);
});

document.getElementById('diskSlider').addEventListener('input', (e) => {
  state.diskIntensity = Number(e.target.value);
  document.getElementById('diskVal').textContent = state.diskIntensity.toFixed(2);
});

document.getElementById('timeSlider').addEventListener('input', (e) => {
  state.timeSpeed = Number(e.target.value);
  document.getElementById('timeVal').textContent = `${state.timeSpeed.toFixed(1)}×`;
});

document.getElementById('labelsToggle').addEventListener('change', (e) => { state.showLabels = e.target.checked; });
document.getElementById('autoOrbitToggle').addEventListener('change', (e) => { state.autoOrbit = e.target.checked; });

document.getElementById('audioBtn').addEventListener('click', () => {
  const on = sound.toggle();
  const dict = I18N[state.lang];
  const btn = document.getElementById('audioBtn');
  btn.classList.toggle('active', on);
  btn.innerHTML = `${on ? '🔊' : '🔇'} <span>${on ? dict.audioOn : dict.audioOff}</span>`;
});

document.getElementById('panelToggleBtn').addEventListener('click', () => {
  state.panelOpen = !state.panelOpen;
  document.getElementById('controlPanel').classList.toggle('collapsed', !state.panelOpen);
});

function toggleHud() {
  state.hudHidden = !state.hudHidden;
  ['hudTop', 'controlPanel', 'scaleDock'].forEach((id) => {
    document.getElementById(id).classList.toggle('hud-hidden', state.hudHidden);
  });
  document.getElementById('restoreUiBtn').hidden = !state.hudHidden;
}
document.getElementById('restoreUiBtn').addEventListener('click', toggleHud);

document.querySelectorAll('.lang-btn').forEach((b) => {
  b.addEventListener('click', () => applyLang(b.dataset.lang));
});

window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  const k = e.key.toLowerCase();
  if (k === 'g') setAntigravity(!state.antigravity);
  else if (k === 'h') toggleHud();
  else if (k === 'c') toggleTour();
  else if (['1', '2', '3', '4', '5'].includes(k)) {
    if (state.tourActive) toggleTour();
    state.targetScale = Number(k) - 1;
  }
});

// ==================== 42s AUTO CINEMA TOUR (C KEY) ====================
function toggleTour() {
  state.tourActive = !state.tourActive;
  state.tourElapsed = 0;
  if (state.tourActive) {
    state.targetScale = 0.0;
    state.logScale = 0.0;
    state.targetPitch = 0.16;
    state.targetAlpha = 1.0;
    state.antigravity = false;
  }
  const dict = I18N[state.lang];
  const btn = document.getElementById('tourBtn');
  btn.classList.toggle('active', state.tourActive);
  btn.innerHTML = `🎬 <span>${state.tourActive ? dict.tourOn : dict.tourOff}</span>`;
}

function stepCinemaTour(dt) {
  if (!state.tourActive) return;
  state.tourElapsed += dt;
  const t = state.tourElapsed;
  // Smooth scripted 42-second Mitaka -> Black Hole -> Antigravity -> Cosmic Web showcase!
  if (t < 6.0) {
    state.targetScale = 0.0;
    state.targetPitch = 0.16 + Math.sin(t * 0.4) * 0.08;
    state.targetYaw += dt * 0.22;
  } else if (t < 13.0) {
    state.targetScale = 1.0;
    state.targetPitch = 0.48;
    state.targetYaw += dt * 0.25;
  } else if (t < 21.5) {
    state.targetScale = 2.0;
    state.targetPitch = 0.18 + Math.sin((t - 13.0) * 0.55) * 0.24;
    state.targetYaw += dt * 0.34;
    if (state.antigravity) setAntigravity(false);
  } else if (t < 29.0) {
    state.targetScale = 2.0;
    state.targetPitch = 0.22 + Math.cos((t - 21.5) * 0.6) * 0.16;
    state.targetYaw += dt * 0.42;
    if (!state.antigravity) setAntigravity(true);
  } else if (t < 35.5) {
    if (state.antigravity) setAntigravity(false);
    state.targetScale = 3.0;
    state.targetPitch = 0.56;
    state.targetYaw += dt * 0.24;
  } else if (t < 42.5) {
    state.targetScale = 4.0;
    state.targetPitch = 0.32;
    state.targetYaw += dt * 0.22;
  } else {
    state.tourElapsed = 0; // loop smoothly
  }
}

// ==================== DIRECT BROWSER RECORDER (ZERO OBS DROP) ====================
let mediaRecorder = null;
let recChunks = [];
function toggleDirectRecord() {
  const dict = I18N[state.lang];
  const btn = document.getElementById('recBtn');
  if (!state.recording) {
    try {
      const stream = canvas.captureStream(30);
      const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      recChunks = [];
      mediaRecorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8000000 });
      mediaRecorder.ondataavailable = (ev) => { if (ev.data.size > 0) recChunks.push(ev.data); };
      mediaRecorder.onstop = () => {
        const blob = new Blob(recChunks, { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `antigravity_cosmos_${Date.now()}.webm`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      };
      mediaRecorder.start(250);
      state.recording = true;
      btn.classList.add('active');
      btn.innerHTML = `⏹️ <span>${dict.recOn}</span>`;
    } catch (err) {
      alert('MediaRecorder unsupported in this browser: ' + err.message);
    }
  } else {
    state.recording = false;
    if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
    btn.classList.remove('active');
    btn.innerHTML = `🔴 <span>${dict.recOff}</span>`;
  }
}

document.getElementById('tourBtn').addEventListener('click', toggleTour);
document.getElementById('recBtn').addEventListener('click', toggleDirectRecord);
document.getElementById('fpsBadge').addEventListener('click', () => {
  state.ultraQuality = !state.ultraQuality;
  resize();
});

function resize() {
  // OBS 60fps mode caps internal render to ~0.85x CSS px (4x lighter GPU load!)
  // Ultra mode renders up to 1.5x Retina DPR
  const scale = state.ultraQuality ? Math.min(window.devicePixelRatio || 1, 1.5) : 0.85;
  canvas.width = Math.max(640, Math.floor(window.innerWidth * scale));
  canvas.height = Math.max(360, Math.floor(window.innerHeight * scale));
  overlay.width = window.innerWidth;
  overlay.height = window.innerHeight;
}
window.addEventListener('resize', resize);

// ==================== MAIN RENDER LOOP ====================
let lastFrame = performance.now();
let fpsFrames = 0;
let fpsLastTime = performance.now();
function animate(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;

  fpsFrames++;
  if (now - fpsLastTime >= 500) {
    const fps = Math.round((fpsFrames * 1000) / (now - fpsLastTime));
    const tag = state.ultraQuality ? '✨ Ultra' : '⚡ OBS 60fps';
    document.getElementById('fpsBadge').textContent = `${tag} · ${fps} FPS`;
    fpsFrames = 0;
    fpsLastTime = now;
  }

  state.simTime += dt * state.timeSpeed;
  if (state.tourActive) {
    stepCinemaTour(dt);
  } else if (state.autoOrbit && !state.dragging) {
    state.targetYaw += dt * 0.085;
  }

  // Smooth inertial interpolation
  state.logScale += (state.targetScale - state.logScale) * 0.09;
  state.yaw += (state.targetYaw - state.yaw) * 0.11;
  state.pitch += (state.targetPitch - state.pitch) * 0.11;
  state.alpha += (state.targetAlpha - state.alpha) * 0.09;

  document.getElementById('scaleSlider').value = state.logScale.toFixed(3);
  updateTelemetry();
  sound.update(state.logScale, state.alpha);

  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.disable(gl.BLEND);
  gl.disable(gl.DEPTH_TEST);

  // PASS 1: Raymarched Cosmos + Planets + Relativistic Black Hole
  gl.useProgram(cosmosProg);
  gl.bindVertexArray(quadVao);
  gl.uniform1i(cu.uEarthTex, 0);
  gl.uniform1i(cu.uEarthMask, 1);
  gl.uniform1i(cu.uJupiterTex, 2);
  gl.uniform1i(cu.uSkyTex, 3);
  gl.uniform2f(cu.uRes, canvas.width, canvas.height);
  gl.uniform1f(cu.uTime, state.simTime);
  gl.uniform1f(cu.uLogScale, state.logScale);
  gl.uniform1f(cu.uYaw, state.yaw);
  gl.uniform1f(cu.uPitch, state.pitch);
  gl.uniform1f(cu.uAlpha, state.alpha);
  gl.uniform1f(cu.uDiskIntensity, state.diskIntensity);
  gl.uniform1f(cu.uShowOrbits, state.showLabels ? 1.0 : 0.0);
  gl.uniform1i(cu.uMaxSteps, state.ultraQuality ? 82 : 54);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

  // Camera View-Projection Matrix (matches Pass 1 smoothstep camDist & FOV = 2*atan(1/1.55))
  const aspect = canvas.width / canvas.height;
  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };
  let camDist = 3.15 + (4.9 - 3.15) * smoothstep(0.0, 1.0, state.logScale);
  camDist = camDist + (5.1 - camDist) * smoothstep(1.0, 2.0, state.logScale);
  const eye = [
    camDist * Math.cos(state.pitch) * Math.sin(state.yaw),
    camDist * Math.sin(state.pitch),
    camDist * Math.cos(state.pitch) * Math.cos(state.yaw),
  ];
  const fovY = 2.0 * Math.atan(1.0 / 1.55);
  const vp = mat4Mul(mat4Perspective(fovY, aspect, 0.05, 80.0), mat4LookAt(eye, [0, 0, 0], [0, 1, 0]));

  // PASS 2: 80,000 GPU Spiral Galaxy & Cosmic Web Stars (Additive)
  if (state.logScale > 2.2) {
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.useProgram(starProg);
    gl.bindVertexArray(starVao);
    gl.uniformMatrix4fv(su.uViewProj, false, vp);
    gl.uniform1f(su.uTime, state.simTime);
    gl.uniform1f(su.uLogScale, state.logScale);
    gl.uniform1f(su.uAlpha, state.alpha);
    gl.drawArrays(gl.POINTS, 0, NUM_STARS);
    gl.disable(gl.BLEND);
  }

  // PASS 3: Mitaka Astronomical Labels Overlay
  drawLabels(vp, overlay.width, overlay.height);

  requestAnimationFrame(animate);
}

// ==================== BOOT ====================
(async () => {
  resize();
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  let saved = null;
  try { saved = localStorage.getItem('cosmos_lab_lang'); } catch (_) {}
  const browserLang = (navigator.language || 'ja').toLowerCase().startsWith('ja') ? 'ja' : 'en';
  applyLang((urlLang === 'en' || urlLang === 'ja') ? urlLang : (saved === 'en' || saved === 'ja') ? saved : browserLang);

  await Promise.all([
    loadTex('assets/earth.jpg', 0),
    loadTex('assets/earth_mask.jpg', 1),
    loadTex('assets/jupiter.jpg', 2),
    loadTex('assets/milkyway.jpg', 3),
  ]);
  requestAnimationFrame(animate);
})();
