import { useEffect, useRef, useState } from "react";

type CharType = "stick" | "sprite" | "rigged" | "shadow" | "comic";

export default function CharacterAnimationDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const [charType, setCharType] = useState<CharType>("stick");

  const characters = [
    { id: "stick" as const, name: "Stick Figure", emoji: "🚶" },
    { id: "sprite" as const, name: "Pixel Sprite", emoji: "👾" },
    { id: "rigged" as const, name: "Rigged 2D", emoji: "🦴" },
    { id: "shadow" as const, name: "Shadow Puppet", emoji: "🎭" },
    { id: "comic" as const, name: "Motion Comic", emoji: "💬" },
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

    let frame = 0;

    const draw = () => {
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, width, height);

      frame++;

      if (charType === "stick") {
        // Stick figure walking
        const x = (frame * 2) % width;
        const y = height / 2;
        const walkCycle = Math.sin(frame * 0.2);

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.lineCap = "round";

        // Head
        ctx.beginPath();
        ctx.arc(x, y - 40, 15, 0, Math.PI * 2);
        ctx.stroke();

        // Body
        ctx.beginPath();
        ctx.moveTo(x, y - 25);
        ctx.lineTo(x, y + 20);
        ctx.stroke();

        // Arms
        ctx.beginPath();
        ctx.moveTo(x, y - 10);
        ctx.lineTo(x - 20, y + walkCycle * 10);
        ctx.moveTo(x, y - 10);
        ctx.lineTo(x + 20, y - walkCycle * 10);
        ctx.stroke();

        // Legs
        ctx.beginPath();
        ctx.moveTo(x, y + 20);
        ctx.lineTo(x - 15, y + 40 + walkCycle * 10);
        ctx.moveTo(x, y + 20);
        ctx.lineTo(x + 15, y + 40 - walkCycle * 10);
        ctx.stroke();
      } else if (charType === "sprite") {
        // Pixel sprite animation
        const spriteSize = 8;
        const x = (frame * 3) % width;
        const y = height / 2;
        const frameNum = Math.floor(frame / 10) % 4;

        ctx.fillStyle = "#10b981";

        // Simple pixel character
        const pixels = [
          [0, 1, 1, 0],
          [1, 1, 1, 1],
          [0, 1, 1, 0],
          [1, 0, 0, 1],
        ];

        pixels.forEach((row, py) => {
          row.forEach((pixel, px) => {
            if (pixel) {
              ctx.fillRect(
                x + px * spriteSize,
                y + py * spriteSize - spriteSize * 2,
                spriteSize,
                spriteSize
              );
            }
          });
        });

        // Animate legs
        const legOffset = frameNum % 2 === 0 ? 0 : spriteSize;
        ctx.fillRect(x, y + spriteSize * 2, spriteSize, spriteSize + legOffset);
        ctx.fillRect(
          x + spriteSize * 3,
          y + spriteSize * 2,
          spriteSize,
          spriteSize + (spriteSize - legOffset)
        );
      } else if (charType === "rigged") {
        // Rigged 2D character (simple bone animation)
        const x = width / 2;
        const y = height / 2;
        const time = frame * 0.05;

        ctx.strokeStyle = "#8b5cf6";
        ctx.lineWidth = 8;
        ctx.lineCap = "round";

        // Torso
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 60);
        ctx.stroke();

        // Head
        ctx.fillStyle = "#8b5cf6";
        ctx.beginPath();
        ctx.arc(x, y - 20, 20, 0, Math.PI * 2);
        ctx.fill();

        // Arms (rotating)
        const armAngle = Math.sin(time) * 0.5;
        ctx.save();
        ctx.translate(x, y + 10);
        ctx.rotate(armAngle);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(40, 0);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.translate(x, y + 10);
        ctx.rotate(-armAngle);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-40, 0);
        ctx.stroke();
        ctx.restore();

        // Legs
        const legAngle = Math.sin(time) * 0.3;
        ctx.save();
        ctx.translate(x, y + 60);
        ctx.rotate(legAngle);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 50);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.translate(x, y + 60);
        ctx.rotate(-legAngle);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 50);
        ctx.stroke();
        ctx.restore();
      } else if (charType === "shadow") {
        // Shadow puppet
        const x = width / 2;
        const y = height / 2;
        const time = frame * 0.03;

        ctx.fillStyle = "#000000";

        // Body silhouette
        ctx.beginPath();
        ctx.ellipse(x, y, 30, 50, 0, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.beginPath();
        ctx.arc(x, y - 60, 25, 0, Math.PI * 2);
        ctx.fill();

        // Arms (waving)
        const armWave = Math.sin(time) * 30;
        ctx.save();
        ctx.translate(x - 30, y - 20);
        ctx.rotate((-45 + armWave) * (Math.PI / 180));
        ctx.fillRect(0, 0, 60, 15);
        ctx.restore();

        ctx.save();
        ctx.translate(x + 30, y - 20);
        ctx.rotate((45 - armWave) * (Math.PI / 180));
        ctx.fillRect(-60, 0, 60, 15);
        ctx.restore();

        // Legs
        ctx.fillRect(x - 20, y + 40, 15, 60);
        ctx.fillRect(x + 5, y + 40, 15, 60);
      } else if (charType === "comic") {
        // Motion comic panels
        const panelWidth = width / 3;
        const panelHeight = height;

        for (let i = 0; i < 3; i++) {
          const x = i * panelWidth;
          const frameOffset = (frame + i * 30) % 90;

          // Panel background
          ctx.fillStyle = i % 2 === 0 ? "#1e293b" : "#334155";
          ctx.fillRect(x, 0, panelWidth, panelHeight);

          // Panel border
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 3;
          ctx.strokeRect(x, 0, panelWidth, panelHeight);

          // Character in different poses
          const charX = x + panelWidth / 2;
          const charY = panelHeight / 2;

          ctx.fillStyle = "#ec4899";
          ctx.beginPath();
          ctx.arc(charX, charY - 30, 20, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillRect(charX - 15, charY - 10, 30, 50);

          // Action lines
          if (frameOffset < 30) {
            ctx.strokeStyle = "#fbbf24";
            ctx.lineWidth = 2;
            for (let j = 0; j < 5; j++) {
              ctx.beginPath();
              ctx.moveTo(charX - 40, charY + j * 10);
              ctx.lineTo(charX - 60, charY + j * 10);
              ctx.stroke();
            }
          }

          // Speech bubble
          if (frameOffset > 60) {
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.ellipse(charX + 40, charY - 40, 30, 20, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#000000";
            ctx.font = "12px Arial";
            ctx.fillText("POW!", charX + 25, charY - 35);
          }
        }
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [charType]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          👤 Character Animation (9 estilos)
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Stick figure, pixel sprite, rigged 2D, shadow puppet e motion comic
        </p>

        <canvas
          ref={canvasRef}
          className="w-full h-64 bg-gray-900/50 rounded-xl"
        />

        <div className="grid grid-cols-3 gap-2 mt-6">
          {characters.map((char) => (
            <button
              key={char.id}
              onClick={() => setCharType(char.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                charType === char.id
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {char.emoji} {char.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
