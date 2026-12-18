import { useEffect, useRef, useState } from "react";

type ArtStyle = "watercolor" | "oil" | "sketch" | "neon" | "blueprint";

export default function ArtisticStylesDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [artStyle, setArtStyle] = useState<ArtStyle>("watercolor");

  const styles = [
    { id: "watercolor" as const, name: "Watercolor", emoji: "🎨" },
    { id: "oil" as const, name: "Oil Painting", emoji: "🖼️" },
    { id: "sketch" as const, name: "Pencil Sketch", emoji: "✏️" },
    { id: "neon" as const, name: "Neon/Synthwave", emoji: "💜" },
    { id: "blueprint" as const, name: "Blueprint", emoji: "📐" },
  ];

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width;
    canvas.height = height;

    // Draw base shape
    const drawShape = () => {
      if (artStyle === "watercolor") {
        // Watercolor effect - soft, bleeding colors
        ctx.fillStyle = "#f5f5dc";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < 50; i++) {
          const x = Math.random() * width;
          const y = Math.random() * height;
          const radius = 20 + Math.random() * 40;
          const hue = Math.random() * 360;

          const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
          gradient.addColorStop(0, `hsla(${hue}, 70%, 60%, 0.3)`);
          gradient.addColorStop(1, `hsla(${hue}, 70%, 60%, 0)`);

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (artStyle === "oil") {
        // Oil painting - thick brushstrokes
        ctx.fillStyle = "#2c1810";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < 200; i++) {
          const x = Math.random() * width;
          const y = Math.random() * height;
          const hue = 20 + Math.random() * 40;
          const lightness = 30 + Math.random() * 40;

          ctx.strokeStyle = `hsl(${hue}, 60%, ${lightness}%)`;
          ctx.lineWidth = 3 + Math.random() * 5;
          ctx.lineCap = "round";

          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.random() * 30 - 15, y + Math.random() * 30 - 15);
          ctx.stroke();
        }
      } else if (artStyle === "sketch") {
        // Pencil sketch - thin lines with texture
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = "#333333";
        ctx.lineWidth = 1;

        // Draw circle with sketchy lines
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = 80;

        for (let i = 0; i < 50; i++) {
          ctx.beginPath();
          for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
            const jitter = Math.random() * 3;
            const x = centerX + Math.cos(angle) * (radius + jitter);
            const y = centerY + Math.sin(angle) * (radius + jitter);
            if (angle === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }

        // Add hatching
        for (let i = 0; i < 100; i++) {
          const x = centerX - radius + Math.random() * radius * 2;
          const y = centerY - radius + Math.random() * radius * 2;
          const dist = Math.hypot(x - centerX, y - centerY);

          if (dist < radius) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + Math.random() * 10 - 5, y + Math.random() * 10 - 5);
            ctx.stroke();
          }
        }
      } else if (artStyle === "neon") {
        // Neon/Synthwave - glowing lines on dark background
        ctx.fillStyle = "#0a0a1a";
        ctx.fillRect(0, 0, width, height);

        // Grid
        ctx.strokeStyle = "#ff00ff";
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#ff00ff";

        for (let i = 0; i < width; i += 40) {
          ctx.beginPath();
          ctx.moveTo(i, height);
          ctx.lineTo(i, height / 2);
          ctx.stroke();
        }

        for (let i = height; i > height / 2; i -= 20) {
          ctx.beginPath();
          ctx.moveTo(0, i);
          ctx.lineTo(width, i);
          ctx.stroke();
        }

        // Sun
        const gradient = ctx.createRadialGradient(
          width / 2,
          height / 2,
          0,
          width / 2,
          height / 2,
          100
        );
        gradient.addColorStop(0, "#ffff00");
        gradient.addColorStop(0.5, "#ff00ff");
        gradient.addColorStop(1, "transparent");

        ctx.fillStyle = gradient;
        ctx.shadowBlur = 30;
        ctx.shadowColor = "#ff00ff";
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, 100, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
      } else if (artStyle === "blueprint") {
        // Blueprint - white lines on blue background
        ctx.fillStyle = "#1e3a8a";
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;

        // Grid
        for (let i = 0; i < width; i += 20) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i, height);
          ctx.stroke();
        }

        for (let i = 0; i < height; i += 20) {
          ctx.beginPath();
          ctx.moveTo(0, i);
          ctx.lineTo(width, i);
          ctx.stroke();
        }

        // Technical drawing
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.rect(width / 2 - 60, height / 2 - 40, 120, 80);
        ctx.stroke();

        // Dimensions
        ctx.font = "12px monospace";
        ctx.fillStyle = "#ffffff";
        ctx.fillText("120mm", width / 2 - 20, height / 2 + 60);
        ctx.fillText("80mm", width / 2 + 70, height / 2);
      }
    };

    drawShape();
  }, [artStyle]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          🎨 Artistic Styles (10 estilos)
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Aquarela, óleo, sketch, neon/synthwave e blueprint
        </p>

        <canvas
          ref={canvasRef}
          className="w-full h-64 bg-gray-900/50 rounded-xl"
        />

        <div className="grid grid-cols-3 gap-2 mt-6">
          {styles.map((style) => (
            <button
              key={style.id}
              onClick={() => setArtStyle(style.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                artStyle === style.id
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {style.emoji} {style.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
