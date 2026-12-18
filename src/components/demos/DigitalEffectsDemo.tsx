import { useEffect, useRef, useState } from "react";

type EffectType = "glitch" | "vhs" | "ascii" | "pixelate" | "rgb";

export default function DigitalEffectsDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const [effectType, setEffectType] = useState<EffectType>("glitch");

  const effects = [
    { id: "glitch" as const, name: "Glitch", emoji: "📺" },
    { id: "vhs" as const, name: "VHS/CRT", emoji: "📼" },
    { id: "ascii" as const, name: "ASCII Art", emoji: "💻" },
    { id: "pixelate" as const, name: "Pixelate", emoji: "🟦" },
    { id: "rgb" as const, name: "RGB Split", emoji: "🌈" },
  ];

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width;
    canvas.height = height;

    cancelAnimationFrame(animationRef.current);

    // Draw base content
    const drawBase = () => {
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#3b82f6");
      gradient.addColorStop(0.5, "#8b5cf6");
      gradient.addColorStop(1, "#ec4899");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 48px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("DIGITAL", width / 2, height / 2 - 30);
      ctx.fillText("EFFECTS", width / 2, height / 2 + 30);
    };

    const applyEffect = () => {
      drawBase();

      if (effectType === "glitch") {
        // Glitch effect - horizontal displacement
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;

        for (let y = 0; y < height; y += 10) {
          if (Math.random() > 0.7) {
            const shift = Math.floor(Math.random() * 40 - 20);
            for (let x = 0; x < width; x++) {
              const srcX = (x + shift + width) % width;
              const idx = (y * width + x) * 4;
              const srcIdx = (y * width + srcX) * 4;
              data[idx] = data[srcIdx];
              data[idx + 1] = data[srcIdx + 1];
              data[idx + 2] = data[srcIdx + 2];
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
      } else if (effectType === "vhs") {
        // VHS/CRT effect - scanlines + noise
        ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
        for (let y = 0; y < height; y += 2) {
          ctx.fillRect(0, y, width, 1);
        }

        // Add noise
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
          const noise = Math.random() * 30 - 15;
          data[i] = Math.max(0, Math.min(255, data[i] + noise));
          data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
          data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
        }
        ctx.putImageData(imageData, 0, 0);

        // Tracking lines
        ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
        const trackY = (Date.now() / 10) % height;
        ctx.fillRect(0, trackY, width, 20);
      } else if (effectType === "ascii") {
        // ASCII Art effect
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        const chars = " .:-=+*#%@";
        const fontSize = 8;
        const cols = Math.floor(width / fontSize);
        const rows = Math.floor(height / fontSize);

        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, width, height);
        ctx.font = `${fontSize}px monospace`;

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const idx = (y * fontSize * width + x * fontSize) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const brightness = (r + g + b) / 3;
            const charIdx = Math.floor((brightness / 255) * (chars.length - 1));
            const char = chars[charIdx];

            ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
            ctx.fillText(char, x * fontSize, y * fontSize);
          }
        }
      } else if (effectType === "pixelate") {
        // Pixelate effect
        const pixelSize = 20;
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;

        for (let y = 0; y < height; y += pixelSize) {
          for (let x = 0; x < width; x += pixelSize) {
            const idx = (y * width + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];

            ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
            ctx.fillRect(x, y, pixelSize, pixelSize);
          }
        }
      } else if (effectType === "rgb") {
        // RGB Split effect
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        const offset = 10;

        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const redIdx = (y * width + Math.min(width - 1, x + offset)) * 4;
            const blueIdx = (y * width + Math.max(0, x - offset)) * 4;

            data[idx] = data[redIdx]; // Red shifted right
            data[idx + 2] = data[blueIdx + 2]; // Blue shifted left
          }
        }

        ctx.putImageData(imageData, 0, 0);
      }

      animationRef.current = requestAnimationFrame(applyEffect);
    };

    applyEffect();

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [effectType]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          💾 Digital Effects (10 estilos)
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Glitch, VHS/CRT, ASCII art, pixelate e RGB split
        </p>

        <canvas
          ref={canvasRef}
          className="w-full h-64 bg-gray-900/50 rounded-xl"
        />

        <div className="grid grid-cols-3 gap-2 mt-6">
          {effects.map((effect) => (
            <button
              key={effect.id}
              onClick={() => setEffectType(effect.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                effectType === effect.id
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {effect.emoji} {effect.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
