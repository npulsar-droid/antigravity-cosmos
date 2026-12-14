# 🌌 ANTIGRAVITY COSMOS — Browser Mini-Mitaka × General-Relativistic Black Hole

**Interactive Live Demo (GitHub Pages · $0 Static · Zero Dependencies):**  
👉 **English:** https://npulsar-droid.github.io/antigravity-cosmos/?lang=en  
👉 **日本語:** https://npulsar-droid.github.io/antigravity-cosmos/?lang=ja

**Zero Blender. Zero Three.js. Zero CDN / npm dependencies. Zero audio files. Only `0.78 MB` total.**  
A browser-native, Mac/mobile-friendly tribute to NAOJ's 4D2U **Mitaka** — spanning **18 orders of magnitude** from Earth Orbit (`12,742 km`) to the Observable Cosmic Web (`13.8 Gly`), powered by **3 seamless Nano Banana 3 textures**, a pure **WebGL2 GLSL Schwarzschild geodesic raymarcher**, **80,000 GPU spiral-galaxy & supercluster stars**, and a signature **`⚡ ANTIGRAVITY MODE`** that flips the gravitational lensing metric sign ($\alpha < 0$) into a repulsive negative-mass lens.

Created by **Pulsar-K**.

---

## ✨ Key Features

- **5-Tier Continuous Logarithmic Cosmic Travel (`10⁴ km → 13.8 Gly`):**
  1. **🌍 Earth Orbit (`1`):** Ray-traced sphere mapped with a seamless Nano Banana 3 equirectangular Earth texture + Python-derived ocean/cloud/land masks for Rayleigh atmospheric limb glow, ocean sun specular glints, procedural night city lights, and orbiting Moon.
  2. **☀️ Solar System (`2`):** Animated plasma Sun + corona, Mitaka orbital ellipses, inner planets, Earth, Mars, Jupiter (NB3 Great Red Spot texture), and ringed Saturn (with Cassini division).
  3. **🕳️ Sagittarius A* Supermassive Black Hole (`3`):** Adaptive Schwarzschild null-geodesic raymarching ($\vec{a} = -\frac{3}{2}\alpha h^2 \vec{r}/|\vec{r}|^5$) bending Nano Banana 3's 360° Milky Way skybox into a live **Einstein Ring**, paired with a volumetric FBM accretion disk and relativistic Doppler beaming.
  4. **🌌 Milky Way Galaxy (`4`):** **80,000 GPU point-cloud stars** sculpted into 4 differentially rotating logarithmic spiral arms + golden central bar + Solar System marker (`26,000 ly`).
  5. **🕸️ Observable Cosmic Web (`5`):** All 80,000 stars morph in 3D into galaxy superclusters woven along dark-matter filaments (`13.8 Gly`).
- **⚡ ANTIGRAVITY MODE (`G` key):** Smoothly flips the gravitational lensing metric from $\alpha = +1.00$ (General Relativity Black Hole) through $\alpha = 0.00$ (Flat Euclidean Space) down to $\alpha = -0.85$ (**Repulsive Negative-Mass Exotic-Matter Lens**), bending the Milky Way outward and reversing disk swirl into glowing cyan-violet plasma!
- **🎬 Built for Creators & Smooth Capture:**
  - `⚡ OBS 60fps` / `✨ Ultra` live quality switcher + real-time FPS readout
  - `C` key **42-second Auto Cinema Tour** (Earth → Solar System → Black Hole → Antigravity Flip → Milky Way → Cosmic Web)
  - `🔴` **Direct Browser WebM Recorder** (`canvas.captureStream` + `MediaRecorder`)
  - `H` key **Cinema Mode** (hide/show all HUD)
  - **Procedural Web Audio API Cosmic Soundscape** (zero audio files — timbre reacts smoothly to cosmic scale & gravity flip!)

## 🎮 Controls

| Control | Action |
|---|---|
| **Drag** | 360° inertial camera orbit |
| **Mouse Wheel / Bottom Slider** | Continuous 18-order logarithmic zoom |
| **`1` – `5`** | Smooth autopilot warp to each cosmic scale tier |
| **`G`** | Toggle **⚡ ANTIGRAVITY MODE** ($\alpha: +1.00 \leftrightarrow -0.85$) |
| **`C`** | Start / stop 42-second Auto Cinema Tour |
| **`H`** | Toggle HUD visibility (Cinema Mode) |

## 💻 Run Locally

```bash
python3 -m http.server 8767
# Open http://localhost:8767
```

---

## 🇯🇵 日本語概要（ブラウザ版ミニ Mitaka × 重力レンズ・ブラックホール）

👉 **ライブ体験デモ（日本語）：** https://npulsar-droid.github.io/antigravity-cosmos/?lang=ja

「Windows 専用の国立天文台 Mitaka を Mac やスマホのブラウザでも体験したい」「`@norio` 氏の `tokyo-platform` のように Blender ゼロ・コード主導で宇宙とブラックホールを描きたい」という着想から生まれた、**完全ゼロ依存・合計わずか `0.78 MB`** の WebGL2 宇宙シミュレーターです。

### 特徴
* **Blender ゼロ・Three.js ゼロ・CDN ゼロ・音声ファイルゼロ：** 純粋なバニラ JS ＋ WebGL2 GLSL ＋ Web Audio API だけでスクラッチ実装（ランニングコスト ¥0）。
* **Nano Banana 3 宇宙テクスチャ3枚（＋Python海面/都市光マスク）＝ 計 `0.78 MB`：** 地球・木星（大赤斑）・360°天の川スカイボックスを経度シームレス接合して使用。
* **⚡ ANTIGRAVITY モード（`G` キー）：** シュヴァルツシルト計量の符号 $\alpha$ を負に反転させ、光を内側に吸い込むブラックホールから**光を外側に弾く「負質量・反重力レンズ」**へリアルタイム変貌！
* **撮影・録画に強い設計：** `⚡ OBS 60fps` 軽量モード、`C` キーによる42秒全自動シネマ飛行、`🔴` ブラウザ直録（WebM）、`H` キーの HUD 非表示モードを搭載。

### クレジット
* Author: **Pulsar-K**
* Zero external dependencies · 100% static HTML / CSS / WebGL2 / Web Audio API
