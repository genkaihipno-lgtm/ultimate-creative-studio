import { useEffect, useRef, useState } from "react";
import { createNoise2D } from "simplex-noise";

type GenType = "flowfield" | "fractal" | "voronoi" | "reaction" | "attractor";

export default function GenerativeArtDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const [genType, setGenType] = useState<GenType>("flowfield");

  const generators = [
    { id: "flowfield" as const, name: "Flow Field", emoji: "🌊" },
    { id: "fractal" as const, name: "Fractal", emoji: "🌀" },
    { id: "voronoi" as const, name: "Voronoi", emoji: "🔷" },
    { id: "reaction" as const, name: "Reaction-Diffusion", emoji: "🧬" },
    { id: "attractor" as const, name: "Strange Attractor", emoji: "🦋" },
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

    if (genType === "flowfield") {
      // Flow Field
      const noise = createNoise2D();
      const particles: { x: number; y: number; vx: number; vy: number }[] = [];

      for (let i = 0; i < 500; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0,
          vy: 0,
        });
      }

      const draw = () => {
        ctx.fillStyle = "rgba(15, 23, 42, 0.05)";
        ctx.fillRect(0, 0, width, height);

        particles.forEach((p) => {
          const angle = noise(p.x * 0.003, p.y * 0.003) * Math.PI * 2;
          p.vx = Math.cos(angle) * 2;
          p.vy = Math.sin(angle) * 2;
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.fillStyle = `hsl(${(angle * 180) / Math.PI + 180}, 70%, 60%)`;
          ctx.fillRect(p.x, p.y, 2, 2);
        });

        animationRef.current = requestAnimationFrame(draw);
      };
      draw();
    } else if (genType === "fractal") {
      // Mandelbrot Fractal
      const maxIter = 100;
      const imageData = ctx.createImageData(width, height);

      for (let px = 0; px < width; px++) {
        for (let py = 0; py < height; py++) {
          let x0 = (px / width) * 3.5 - 2.5;
          let y0 = (py / height) * 2 - 1;
          let x = 0;
          let y = 0;
          let iteration = 0;

          while (x * x + y * y <= 4 && iteration < maxIter) {
            const xTemp = x * x - y * y + x0;
            y = 2 * x * y + y0;
            x = xTemp;
            iteration++;
          }

          const idx = (py * width + px) * 4;
          const color = iteration === maxIter ? 0 : (iteration / maxIter) * 255;
          imageData.data[idx] = color;
          imageData.data[idx + 1] = color * 0.5;
          imageData.data[idx + 2] = 255 - color;
          imageData.data[idx + 3] = 255;
        }
      }
      ctx.putImageData(imageData, 0, 0);
    } else if (genType === "voronoi") {
      // Voronoi Diagram
      const points: { x: number; y: number; color: string }[] = [];
      const numPoints = 50;

      for (let i = 0; i < numPoints; i++) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          color: `hsl(${(i / numPoints) * 360}, 70%, 60%)`,
        });
      }

      const imageData = ctx.createImageData(width, height);

      for (let px = 0; px < width; px++) {
        for (let py = 0; py < height; py++) {
          let minDist = Infinity;
          let closestColor = "#000";

          points.forEach((p) => {
            const dist = Math.hypot(px - p.x, py - p.y);
            if (dist < minDist) {
              minDist = dist;
              closestColor = p.color;
            }
          });

          const idx = (py * width + px) * 4;
          const rgb = hexToRgb(closestColor);
          imageData.data[idx] = rgb.r;
          imageData.data[idx + 1] = rgb.g;
          imageData.data[idx + 2] = rgb.b;
          imageData.data[idx + 3] = 255;
        }
      }
      ctx.putImageData(imageData, 0, 0);
    } else if (genType === "reaction") {
      // Reaction-Diffusion (Gray-Scott model)
      const gridA: number[][] = [];
      const gridB: number[][] = [];
      const size = 100;
      const cellW = width / size;
      const cellH = height / size;

      for (let i = 0; i < size; i++) {
        gridA[i] = [];
        gridB[i] = [];
        for (let j = 0; j < size; j++) {
          gridA[i][j] = 1;
          gridB[i][j] = 0;
        }
      }

      // Seed
      for (let i = size / 2 - 5; i < size / 2 + 5; i++) {
        for (let j = size / 2 - 5; j < size / 2 + 5; j++) {
          gridB[i][j] = 1;
        }
      }

      const dA = 1.0;
      const dB = 0.5;
      const feed = 0.055;
      const kill = 0.062;

      const step = () => {
        const newA: number[][] = [];
        const newB: number[][] = [];

        for (let i = 0; i < size; i++) {
          newA[i] = [];
          newB[i] = [];
          for (let j = 0; j < size; j++) {
            const lapA =
              (gridA[(i + 1) % size][j] +
                gridA[(i - 1 + size) % size][j] +
                gridA[i][(j + 1) % size] +
                gridA[i][(j - 1 + size) % size] -
                4 * gridA[i][j]);
            const lapB =
              (gridB[(i + 1) % size][j] +
                gridB[(i - 1 + size) % size][j] +
                gridB[i][(j + 1) % size] +
                gridB[i][(j - 1 + size) % size] -
                4 * gridB[i][j]);

            const abb = gridA[i][j] * gridB[i][j] * gridB[i][j];
            newA[i][j] = gridA[i][j] + (dA * lapA - abb + feed * (1 - gridA[i][j])) * 1.0;
            newB[i][j] = gridB[i][j] + (dB * lapB + abb - (kill + feed) * gridB[i][j]) * 1.0;
            newA[i][j] = Math.max(0, Math.min(1, newA[i][j]));
            newB[i][j] = Math.max(0, Math.min(1, newB[i][j]));
          }
        }

        for (let i = 0; i < size; i++) {
          for (let j = 0; j < size; j++) {
            gridA[i][j] = newA[i][j];
            gridB[i][j] = newB[i][j];
          }
        }

        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < size; i++) {
          for (let j = 0; j < size; j++) {
            const val = gridB[i][j];
            ctx.fillStyle = `hsl(${val * 270}, 70%, ${val * 50 + 20}%)`;
            ctx.fillRect(i * cellW, j * cellH, cellW, cellH);
          }
        }

        animationRef.current = requestAnimationFrame(step);
      };
      step();
    } else if (genType === "attractor") {
      // Lorenz Attractor
      let x = 0.1;
      let y = 0;
      let z = 0;
      const dt = 0.01;
      const sigma = 10;
      const rho = 28;
      const beta = 8 / 3;

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, width, height);

      const draw = () => {
        for (let i = 0; i < 100; i++) {
          const dx = (sigma * (y - x)) * dt;
          const dy = (x * (rho - z) - y) * dt;
          const dz = (x * y - beta * z) * dt;

          x += dx;
          y += dy;
          z += dz;

          const px = (x + 25) * (width / 50);
          const py = (z - 25) * (height / 50);

          ctx.fillStyle = `hsl(${(z / 50) * 360}, 70%, 60%)`;
          ctx.fillRect(px, py, 2, 2);
        }

        animationRef.current = requestAnimationFrame(draw);
      };
      draw();
    }

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [genType]);

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 0, g: 0, b: 0 };
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          🎨 Generative Art (21 estilos)
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Flow fields, fractais, voronoi, reaction-diffusion e atratores estranhos
        </p>

        <canvas
          ref={canvasRef}
          className="w-full h-64 bg-gray-900/50 rounded-xl"
        />

        <div className="grid grid-cols-3 gap-2 mt-6">
          {generators.map((gen) => (
            <button
              key={gen.id}
              onClick={() => setGenType(gen.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                genType === gen.id
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {gen.emoji} {gen.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
