# 📚 Bibliotecas Instaladas — Documentação Completa

> **30+ bibliotecas para criação multimídia profissional no browser**

---

## 🤖 IA Generativa & LLMs

### @mlc-ai/web-llm
**ChatGPT Local no Browser**
- **Tamanho:** ~2GB (modelo Llama 3.2 3B)
- **Uso:** Executar LLMs localmente com WebGPU
- **Exemplo:**
```typescript
import { CreateMLCEngine } from "@mlc-ai/web-llm";

const engine = await CreateMLCEngine("Llama-3.2-3B-Instruct-q4f16_1-MLC");
const reply = await engine.chat.completions.create({
  messages: [{ role: "user", content: "Hello!" }]
});
console.log(reply.choices[0].message.content);
```

### @huggingface/transformers
**Modelos de IA no Browser**
- **Tamanho:** ~50-500MB por modelo
- **Uso:** Whisper (transcrição), ViT (visão), etc.
- **Exemplo:**
```typescript
import { pipeline } from "@huggingface/transformers";

const transcriber = await pipeline("automatic-speech-recognition", "Xenova/whisper-tiny");
const result = await transcriber(audioData);
```

---

## 🎬 Animação 2D/3D

### GSAP
**Timeline Profissional**
- **Tamanho:** ~100KB
- **Uso:** Animações complexas com timeline
- **Exemplo:**
```typescript
import gsap from "gsap";

gsap.timeline()
  .to(".box", { x: 100, duration: 1 })
  .to(".box", { rotation: 360, duration: 1 })
  .to(".box", { scale: 2, duration: 0.5 });
```

### Anime.js
**Animações Leves e Universais**
- **Tamanho:** ~17KB
- **Uso:** Animações CSS/SVG/DOM
- **Exemplo:**
```typescript
import { animate, stagger } from "animejs";

animate(".cell", {
  translateX: 100,
  delay: stagger(30, { grid: [8, 8], from: "center" }),
  duration: 1000
});
```

### Three.js
**3D WebGL**
- **Tamanho:** ~600KB
- **Uso:** Cenas 3D, modelos, iluminação
- **Exemplo:**
```typescript
import * as THREE from "three";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, w/h, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshPhongMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
```

### Matter.js
**Física 2D**
- **Tamanho:** ~200KB
- **Uso:** Simulações físicas, jogos
- **Exemplo:**
```typescript
import Matter from "matter-js";

const engine = Matter.Engine.create();
const box = Matter.Bodies.rectangle(400, 200, 80, 80);
const ground = Matter.Bodies.rectangle(400, 600, 810, 60, { isStatic: true });

Matter.World.add(engine.world, [box, ground]);
Matter.Engine.run(engine);
```

### Konva
**Canvas 2D Interativo**
- **Tamanho:** ~300KB
- **Uso:** Editores, drag-drop, objetos interativos
- **Exemplo:**
```typescript
import Konva from "konva";

const stage = new Konva.Stage({ container: "container", width: 600, height: 400 });
const layer = new Konva.Layer();

const circle = new Konva.Circle({
  x: 100, y: 100, radius: 50,
  fill: "red", draggable: true
});

layer.add(circle);
stage.add(layer);
```

### PixiJS
**Rendering 2D de Alta Performance**
- **Tamanho:** ~400KB
- **Uso:** Jogos 2D, visualizações
- **Performance:** 50,000+ sprites a 60fps

### React Spring
**Animações com Física de Mola**
- **Tamanho:** ~80KB
- **Uso:** Animações naturais em React
- **Exemplo:**
```typescript
import { useSpring, animated } from "react-spring";

const props = useSpring({
  from: { scale: 1 },
  to: { scale: 1.2 },
  config: { tension: 200, friction: 10 }
});

return <animated.div style={props}>Hello</animated.div>;
```

### Lenis
**Smooth Scroll**
- **Tamanho:** ~15KB
- **Uso:** Scroll suave, integração com GSAP

---

## 🎵 Áudio & SFX

### Tone.js
**Síntese Musical e Efeitos**
- **Tamanho:** ~500KB
- **Uso:** Síntese, efeitos, sequenciamento
- **Exemplo:**
```typescript
import * as Tone from "tone";

const reverb = new Tone.Reverb({ decay: 3 }).toDestination();
const synth = new Tone.PolySynth(Tone.Synth).connect(reverb);

const loop = new Tone.Loop((time) => {
  synth.triggerAttackRelease("C4", "8n", time);
}, "4n").start(0);

Tone.Transport.start();
```

### Howler.js
**Playback de Áudio Confiável**
- **Tamanho:** ~30KB
- **Uso:** Playback cross-browser
- **Exemplo:**
```typescript
import { Howl } from "howler";

const sound = new Howl({ src: ["sound.mp3"] });
sound.play();
```

### Meyda
**Análise de Áudio em Tempo Real**
- **Tamanho:** ~50KB
- **Uso:** FFT, spectral features

---

## 🎨 Design & VFX

### Fabric.js
**Editor de Imagens Completo**
- **Tamanho:** ~300KB
- **Uso:** Manipulação de imagens, objetos
- **Exemplo:**
```typescript
import { Canvas, Rect } from "fabric";

const canvas = new Canvas("canvas", { width: 800, height: 600 });
const rect = new Rect({
  left: 100, top: 100,
  fill: "red", width: 100, height: 100
});
canvas.add(rect);
```

### Cropper.js
**Crop e Resize de Imagens**
- **Tamanho:** ~50KB
- **Uso:** Interface de crop interativa

### VFX-JS
**Efeitos Visuais WebGL**
- **Tamanho:** ~100KB
- **Uso:** Glitch, RGB shift, pixelate
- **Exemplo:**
```typescript
import VFXJS from "@vfx-js/core";

const vfx = new VFXJS();
vfx.add(element, { shader: "glitch" });
```

### Flubber
**Morphing SVG Suave**
- **Tamanho:** ~15KB
- **Uso:** Interpolação entre formas SVG

### Postprocessing
**Efeitos Pós-Processamento 3D**
- **Tamanho:** ~200KB
- **Uso:** Bloom, SSAO, DOF, film grain
- **Exemplo:**
```typescript
import { EffectComposer, BloomPass } from "postprocessing";

const composer = new EffectComposer(renderer);
composer.addPass(new BloomPass({ intensity: 1.5 }));
```

---

## 📊 Visualização

### D3.js
**Visualizações Científicas**
- **Tamanho:** ~250KB
- **Uso:** Grafos, charts, visualizações custom
- **Exemplo:**
```typescript
import * as d3 from "d3";

const simulation = d3.forceSimulation(nodes)
  .force("link", d3.forceLink(links).distance(50))
  .force("charge", d3.forceManyBody().strength(-100))
  .force("center", d3.forceCenter(width/2, height/2));
```

### Chart.js
**Gráficos Estatísticos**
- **Tamanho:** ~200KB
- **Uso:** Charts interativos

---

## 🌍 Geração Procedural

### Simplex Noise
**Noise para Terrenos e Texturas**
- **Tamanho:** ~10KB
- **Uso:** Geração procedural de mundos
- **Exemplo:**
```typescript
import { createNoise2D } from "simplex-noise";

const noise = createNoise2D();
const height = noise(x * 0.01) * 0.5 + 
               noise(x * 0.05) * 0.25 +
               noise(x * 0.1) * 0.125;
```

---

## 🔤 Tipografia

### OpenType.js
**Manipulação de Fontes**
- **Tamanho:** ~150KB
- **Uso:** Tipografia cinética, animações de texto
- **Exemplo:**
```typescript
import * as opentype from "opentype.js";

const font = await opentype.load("font.woff2");
const path = font.getPath("A", 0, 0, 100);
path.draw(ctx);
```

---

## 🌐 IoT & Real-time

### MQTT.js
**Protocolo IoT**
- **Tamanho:** ~100KB
- **Uso:** Comunicação com dispositivos IoT
- **Exemplo:**
```typescript
import { connect } from "mqtt";

const client = connect("wss://mqtt.example.com");
client.subscribe("home/lights");
client.on("message", (topic, message) => {
  console.log("Light state:", message.toString());
});
```

### Socket.io Client
**Comunicação Real-time**
- **Tamanho:** ~50KB
- **Uso:** Apps colaborativos, chat

### PeerJS
**P2P WebRTC**
- **Tamanho:** ~100KB
- **Uso:** Comunicação direta entre browsers

---

## 📹 Vídeo

### FFmpeg WASM
**Transcodificação no Browser**
- **Tamanho:** ~25MB (WASM)
- **Uso:** Conversão, corte, filtros de vídeo
- **Exemplo:**
```typescript
import { FFmpeg } from "@ffmpeg/ffmpeg";

const ffmpeg = new FFmpeg();
await ffmpeg.load();

await ffmpeg.exec([
  "-i", "input.mp4",
  "-ss", "00:00:10",
  "-to", "00:00:30",
  "-c", "copy",
  "output.mp4"
]);
```

### WaveSurfer.js
**Waveform Interativa**
- **Tamanho:** ~150KB
- **Uso:** Visualização de áudio, legendas sincronizadas

---

## 📦 Dependências de Desenvolvimento

- `react` — Framework UI
- `react-dom` — Rendering React
- `typescript` — Tipagem estática
- `vite` — Build tool
- `tailwindcss` — Framework CSS
- `@types/*` — Tipagens TypeScript

---

## 🚀 Instalação Completa

```bash
# IA Generativa
npm install @mlc-ai/web-llm @huggingface/transformers

# Animação 2D/3D
npm install gsap animejs three matter-js konva pixi.js react-spring lenis

# Áudio
npm install tone howler meyda

# Design & VFX
npm install fabric cropperjs @vfx-js/core flubber postprocessing

# Visualização
npm install d3 chart.js

# Geração Procedural
npm install simplex-noise

# Tipografia
npm install opentype.js

# IoT & Real-time
npm install mqtt socket.io-client peerjs

# Vídeo
npm install @ffmpeg/ffmpeg wavesurfer.js
```

---

**Total: 30+ bibliotecas • 100% client-side • WebGPU ready** 🚀
