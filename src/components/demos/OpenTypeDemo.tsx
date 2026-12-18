import { useEffect, useRef, useState } from "react";
// @ts-ignore
import * as opentype from "opentype.js";

export default function OpenTypeDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [text, setText] = useState("KINETIC");
  const [fontSize, setFontSize] = useState(120);
  const [weight, setWeight] = useState(700);
  const [animation, setAnimation] = useState<"wave" | "bounce" | "glitch">("wave");
  const [font, setFont] = useState<any>(null);

  useEffect(() => {
    // Load a default font
    opentype.load(
      "https://fonts.gstatic.com/s/roboto/v30/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3yUBHMdazQ.woff2",
      (err: any, loadedFont: any) => {
        if (!err && loadedFont) {
          setFont(loadedFont);
        }
      }
    );
  }, []);

  useEffect(() => {
    if (!font || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = 300;
    canvas.width = width;
    canvas.height = height;

    let animationFrame: number;
    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#1e1b4b");
      gradient.addColorStop(1, "#312e81");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw each letter with animation
      const letters = text.split("");
      const totalWidth = letters.length * fontSize * 0.6;
      const startX = (width - totalWidth) / 2;

      letters.forEach((letter, i) => {
        let x = startX + i * fontSize * 0.6;
        let y = height / 2 + fontSize / 3;

        // Apply animation
        if (animation === "wave") {
          y += Math.sin(time * 0.05 + i * 0.5) * 20;
        } else if (animation === "bounce") {
          y += Math.abs(Math.sin(time * 0.08 + i * 0.3)) * -30;
        } else if (animation === "glitch") {
          if (Math.random() > 0.95) {
            x += (Math.random() - 0.5) * 10;
            y += (Math.random() - 0.5) * 10;
          }
        }

        // Draw letter
        const path = font.getPath(letter, x, y, fontSize);
        
        // Color based on position
        const hue = (i / letters.length) * 360;
        ctx.fillStyle = `hsl(${hue}, 70%, 60%)`;
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        
        path.draw(ctx);
        path.fill(ctx);
        path.stroke(ctx);
      });

      time++;
      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [font, text, fontSize, weight, animation]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          🔤 OpenType.js — Tipografia Cinética
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Manipulação de fontes em tempo real com animações por caractere
        </p>

        <canvas
          ref={canvasRef}
          className="w-full rounded-xl overflow-hidden"
          style={{ height: "300px" }}
        />

        <div className="space-y-4 mt-6">
          {/* Text input */}
          <div className="space-y-2">
            <label className="text-xs text-gray-400">Texto</label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value.toUpperCase())}
              className="w-full rounded-xl bg-gray-700 px-4 py-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              maxLength={10}
            />
          </div>

          {/* Font size */}
          <div className="space-y-2">
            <label className="text-xs text-gray-400 flex justify-between">
              <span>Tamanho da Fonte</span>
              <span className="text-indigo-400 font-mono">{fontSize}px</span>
            </label>
            <input
              type="range"
              min="40"
              max="200"
              step="10"
              value={fontSize}
              onChange={(e) => setFontSize(parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Animation selector */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "wave", name: "Onda", emoji: "🌊" },
              { id: "bounce", name: "Bounce", emoji: "⚡" },
              { id: "glitch", name: "Glitch", emoji: "📺" },
            ].map((a) => (
              <button
                key={a.id}
                onClick={() => setAnimation(a.id as any)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  animation === a.id
                    ? "bg-indigo-500 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {a.emoji} {a.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-sm font-semibold text-gray-400 mb-3">Código</h3>
        <pre className="text-xs text-gray-300 bg-gray-900/50 rounded-lg p-4 overflow-x-auto">
          {`import opentype from 'opentype.js';

// Carregar fonte
const font = await opentype.load('font.woff2');

// Animar cada letra individualmente
letters.forEach((letter, i) => {
  // Aplicar animação
  let y = baseY + Math.sin(time + i * 0.5) * 20;
  
  // Obter path da letra
  const path = font.getPath(letter, x, y, fontSize);
  
  // Desenhar com cor única
  ctx.fillStyle = \`hsl(\${hue}, 70%, 60%)\`;
  path.draw(ctx);
  path.fill(ctx);
});`}
        </pre>
      </div>
    </div>
  );
}
