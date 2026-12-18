import { useEffect, useRef, useState } from "react";

type ParticleType = "fireworks" | "rain" | "aurora" | "fireflies" | "starfield";

export default function ParticleEffectsDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const [particleType, setParticleType] = useState<ParticleType>("fireworks");

  const particles = [
    { id: "fireworks" as const, name: "Fireworks", emoji: "🎆" },
    { id: "rain" as const, name: "Rain/Snow", emoji: "🌧️" },
    { id: "aurora" as const, name: "Aurora", emoji: "🌌" },
    { id: "fireflies" as const, name: "Fireflies", emoji: "✨" },
    { id: "starfield" as const, name: "Starfield", emoji: "⭐" },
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

    if (particleType === "fireworks") {
      // Fireworks
      const particles: any[] = [];

      const createFirework = (x: number, y: number) => {
        const hue = Math.random() * 360;
        for (let i = 0; i < 50; i++) {
          const angle = (i / 50) * Math.PI * 2;
          const speed = 2 + Math.random() * 3;
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            hue,
          });
        }
      };

      const draw = () => {
        ctx.fillStyle = "rgba(15, 23, 42, 0.1)";
        ctx.fillRect(0, 0, width, height);

        if (Math.random() > 0.95) {
          createFirework(Math.random() * width, Math.random() * height * 0.5);
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.1; // gravity
          p.life -= 0.01;

          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.fillStyle = `hsla(${p.hue}, 70%, 60%, ${p.life})`;
          ctx.fillRect(p.x, p.y, 3, 3);
        }

        animationRef.current = requestAnimationFrame(draw);
      };
      draw();
    } else if (particleType === "rain") {
      // Rain
      const drops: any[] = [];

      for (let i = 0; i < 100; i++) {
        drops.push({
          x: Math.random() * width,
          y: Math.random() * height,
          speed: 5 + Math.random() * 10,
          length: 10 + Math.random() * 20,
        });
      }

      const draw = () => {
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = "#60a5fa";
        ctx.lineWidth = 2;

        drops.forEach((drop) => {
          ctx.beginPath();
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x, drop.y + drop.length);
          ctx.stroke();

          drop.y += drop.speed;
          if (drop.y > height) {
            drop.y = -drop.length;
            drop.x = Math.random() * width;
          }
        });

        animationRef.current = requestAnimationFrame(draw);
      };
      draw();
    } else if (particleType === "aurora") {
      // Aurora Borealis
      let time = 0;

      const draw = () => {
        ctx.fillStyle = "rgba(15, 23, 42, 0.1)";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < 5; i++) {
          const gradient = ctx.createLinearGradient(0, 0, 0, height);
          gradient.addColorStop(0, "transparent");
          gradient.addColorStop(0.5, `hsla(${120 + i * 20}, 70%, 50%, 0.3)`);
          gradient.addColorStop(1, "transparent");

          ctx.fillStyle = gradient;
          ctx.beginPath();

          for (let x = 0; x < width; x += 10) {
            const y =
              height / 2 +
              Math.sin(x * 0.01 + time + i) * 50 +
              Math.sin(x * 0.02 + time * 1.5) * 30;
            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }

          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.closePath();
          ctx.fill();
        }

        time += 0.01;
        animationRef.current = requestAnimationFrame(draw);
      };
      draw();
    } else if (particleType === "fireflies") {
      // Fireflies
      const flies: any[] = [];

      for (let i = 0; i < 50; i++) {
        flies.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          phase: Math.random() * Math.PI * 2,
        });
      }

      const draw = () => {
        ctx.fillStyle = "rgba(15, 23, 42, 0.1)";
        ctx.fillRect(0, 0, width, height);

        flies.forEach((fly) => {
          fly.x += fly.vx;
          fly.y += fly.vy;
          fly.phase += 0.05;

          if (fly.x < 0 || fly.x > width) fly.vx *= -1;
          if (fly.y < 0 || fly.y > height) fly.vy *= -1;

          const brightness = (Math.sin(fly.phase) + 1) / 2;
          const radius = 3 + brightness * 5;

          const gradient = ctx.createRadialGradient(
            fly.x,
            fly.y,
            0,
            fly.x,
            fly.y,
            radius
          );
          gradient.addColorStop(0, `rgba(255, 255, 100, ${brightness})`);
          gradient.addColorStop(1, "transparent");

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(fly.x, fly.y, radius, 0, Math.PI * 2);
          ctx.fill();
        });

        animationRef.current = requestAnimationFrame(draw);
      };
      draw();
    } else if (particleType === "starfield") {
      // Starfield
      const stars: any[] = [];

      for (let i = 0; i < 200; i++) {
        stars.push({
          x: Math.random() * width - width / 2,
          y: Math.random() * height - height / 2,
          z: Math.random() * width,
        });
      }

      const draw = () => {
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, width, height);

        stars.forEach((star) => {
          star.z -= 2;
          if (star.z <= 0) {
            star.z = width;
          }

          const sx = (star.x / star.z) * width + width / 2;
          const sy = (star.y / star.z) * height + height / 2;
          const size = (1 - star.z / width) * 3;

          ctx.fillStyle = `rgba(255, 255, 255, ${1 - star.z / width})`;
          ctx.fillRect(sx, sy, size, size);
        });

        animationRef.current = requestAnimationFrame(draw);
      };
      draw();
    }

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [particleType]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          ✨ Particle Effects (8 estilos)
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Fogos de artifício, chuva, aurora boreal, vagalumes e campo estelar
        </p>

        <canvas
          ref={canvasRef}
          className="w-full h-64 bg-gray-900/50 rounded-xl"
        />

        <div className="grid grid-cols-3 gap-2 mt-6">
          {particles.map((particle) => (
            <button
              key={particle.id}
              onClick={() => setParticleType(particle.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                particleType === particle.id
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {particle.emoji} {particle.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
