import { useEffect, useRef, useState } from "react";
import { createNoise2D, createNoise3D } from "simplex-noise";

export default function ProceduralDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<"terrain" | "clouds" | "marble">("terrain");
  const [scale, setScale] = useState(0.01);
  const [octaves, setOctaves] = useState(4);
  const noise2DRef = useRef(createNoise2D());
  const noise3DRef = useRef(createNoise3D());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = 400;
    canvas.width = width;
    canvas.height = height;

    const imageData = ctx.createImageData(width, height);
    const data = imageData.data;

    // Generate noise with octaves (fractal brownian motion)
    const fbm = (x: number, y: number) => {
      let value = 0;
      let amplitude = 1;
      let frequency = scale;
      let maxValue = 0;

      for (let i = 0; i < octaves; i++) {
        value += noise2DRef.current(x * frequency, y * frequency) * amplitude;
        maxValue += amplitude;
        amplitude *= 0.5;
        frequency *= 2;
      }

      return value / maxValue;
    };

    if (mode === "terrain") {
      // Terrain generation with height-based coloring
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const noise = fbm(x, y);
          const idx = (y * width + x) * 4;

          // Color based on height
          if (noise < -0.3) {
            // Deep water
            data[idx] = 20;
            data[idx + 1] = 50;
            data[idx + 2] = 100;
          } else if (noise < -0.1) {
            // Shallow water
            data[idx] = 50;
            data[idx + 1] = 100;
            data[idx + 2] = 150;
          } else if (noise < 0) {
            // Sand
            data[idx] = 200;
            data[idx + 1] = 180;
            data[idx + 2] = 100;
          } else if (noise < 0.3) {
            // Grass
            data[idx] = 50;
            data[idx + 1] = 150;
            data[idx + 2] = 50;
          } else if (noise < 0.5) {
            // Forest
            data[idx] = 30;
            data[idx + 1] = 100;
            data[idx + 2] = 30;
          } else if (noise < 0.7) {
            // Mountain
            data[idx] = 100;
            data[idx + 1] = 100;
            data[idx + 2] = 100;
          } else {
            // Snow
            data[idx] = 255;
            data[idx + 1] = 255;
            data[idx + 2] = 255;
          }
          data[idx + 3] = 255;
        }
      }
    } else if (mode === "clouds") {
      // Cloud generation
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const noise = fbm(x, y);
          const idx = (y * width + x) * 4;

          const cloud = Math.max(0, (noise + 1) / 2);
          const brightness = Math.floor(cloud * 255);

          data[idx] = brightness;
          data[idx + 1] = brightness;
          data[idx + 2] = brightness;
          data[idx + 3] = 255;
        }
      }
    } else if (mode === "marble") {
      // Marble texture
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const noise = fbm(x, y);
          const idx = (y * width + x) * 4;

          const marble = Math.sin((x * 0.02 + noise * 5) * Math.PI) * 0.5 + 0.5;
          const brightness = Math.floor(marble * 255);

          data[idx] = brightness;
          data[idx + 1] = brightness * 0.9;
          data[idx + 2] = brightness * 0.8;
          data[idx + 3] = 255;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
  }, [mode, scale, octaves]);

  const randomize = () => {
    noise2DRef.current = createNoise2D();
    noise3DRef.current = createNoise3D();
    setScale(scale); // Trigger re-render
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          🌍 Geração Procedural — Simplex Noise
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Terrenos, nuvens e texturas geradas algoritmicamente com Fractal Brownian Motion
        </p>

        <canvas
          ref={canvasRef}
          className="w-full rounded-xl overflow-hidden"
          style={{ height: "400px" }}
        />

        <div className="space-y-4 mt-6">
          {/* Mode selector */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "terrain", name: "Terreno", emoji: "🏔️" },
              { id: "clouds", name: "Nuvens", emoji: "☁️" },
              { id: "marble", name: "Mármore", emoji: "🎨" },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id as any)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  mode === m.id
                    ? "bg-indigo-500 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {m.emoji} {m.name}
              </button>
            ))}
          </div>

          {/* Scale */}
          <div className="space-y-2">
            <label className="text-xs text-gray-400 flex justify-between">
              <span>Escala</span>
              <span className="text-indigo-400 font-mono">{scale.toFixed(3)}</span>
            </label>
            <input
              type="range"
              min="0.001"
              max="0.05"
              step="0.001"
              value={scale}
              onChange={(e) => setScale(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Octaves */}
          <div className="space-y-2">
            <label className="text-xs text-gray-400 flex justify-between">
              <span>Oitavas (detalhe)</span>
              <span className="text-indigo-400 font-mono">{octaves}</span>
            </label>
            <input
              type="range"
              min="1"
              max="8"
              step="1"
              value={octaves}
              onChange={(e) => setOctaves(parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          <button
            onClick={randomize}
            className="w-full rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:from-green-600 hover:to-emerald-700 transition-all"
          >
            🎲 Gerar Novo Mundo
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-sm font-semibold text-gray-400 mb-3">Código</h3>
        <pre className="text-xs text-gray-300 bg-gray-900/50 rounded-lg p-4 overflow-x-auto">
          {`import { createNoise2D } from 'simplex-noise';

const noise = createNoise2D();

// Fractal Brownian Motion (múltiplas oitavas)
const fbm = (x, y) => {
  let value = 0;
  let amplitude = 1;
  let frequency = scale;
  
  for (let i = 0; i < octaves; i++) {
    value += noise(x * frequency, y * frequency) * amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  
  return value;
};

// Gerar terreno com cores baseadas na altura
const height = fbm(x, y);
if (height < -0.3) color = 'deep_water';
else if (height < 0) color = 'sand';
else if (height < 0.3) color = 'grass';
else if (height < 0.7) color = 'mountain';
else color = 'snow';`}
        </pre>
      </div>
    </div>
  );
}
