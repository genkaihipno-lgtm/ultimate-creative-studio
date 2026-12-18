import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";

type SimType = "rigid" | "soft" | "cloth" | "fluid" | "particles";

export default function PhysicsSimulationDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const [simType, setSimType] = useState<SimType>("rigid");

  const simulations = [
    { id: "rigid" as const, name: "Rigid Body", emoji: "🧱" },
    { id: "soft" as const, name: "Soft Body", emoji: "🟢" },
    { id: "cloth" as const, name: "Cloth", emoji: "🧣" },
    { id: "fluid" as const, name: "Fluid", emoji: "💧" },
    { id: "particles" as const, name: "Particles", emoji: "✨" },
  ];

  useEffect(() => {
    if (!canvasRef.current) return;

    // Cleanup previous engine
    if (engineRef.current) {
      Matter.Engine.clear(engineRef.current);
    }

    const canvas = canvasRef.current;
    const { width, height } = canvas.getBoundingClientRect();

    // Create engine
    const engine = Matter.Engine.create();
    engineRef.current = engine;

    // Create renderer
    const render = Matter.Render.create({
      canvas: canvas,
      engine: engine,
      options: {
        width,
        height,
        wireframes: false,
        background: "transparent",
      },
    });

    // Add ground
    const ground = Matter.Bodies.rectangle(width / 2, height - 20, width, 40, {
      isStatic: true,
      render: { fillStyle: "#374151" },
    });

    Matter.Composite.add(engine.world, ground);

    if (simType === "rigid") {
      // Rigid bodies - falling boxes
      for (let i = 0; i < 15; i++) {
        const box = Matter.Bodies.rectangle(
          Math.random() * width,
          Math.random() * -500,
          30 + Math.random() * 30,
          30 + Math.random() * 30,
          {
            render: {
              fillStyle: `hsl(${Math.random() * 360}, 70%, 60%)`,
            },
          }
        );
        Matter.Composite.add(engine.world, box);
      }
    } else if (simType === "soft") {
      // Soft body - circle
      const circle = Matter.Bodies.circle(width / 2, 100, 50, {
        render: { fillStyle: "#10b981" },
        restitution: 0.8,
      });
      Matter.Composite.add(engine.world, circle);
    } else if (simType === "cloth") {
      // Cloth simulation
      const group = Matter.Body.nextGroup(true);
      const particles: Matter.Body[] = [];
      const constraints: Matter.Constraint[] = [];

      const columns = 20;
      const rows = 10;
      const spacing = 20;

      for (let i = 0; i < columns; i++) {
        for (let j = 0; j < rows; j++) {
          const particle = Matter.Bodies.circle(
            100 + i * spacing,
            50 + j * spacing,
            3,
            {
              collisionFilter: { group },
              render: { fillStyle: "#8b5cf6" },
            }
          );
          particles.push(particle);
          Matter.Composite.add(engine.world, particle);

          if (i > 0) {
            const constraint = Matter.Constraint.create({
              bodyA: particle,
              bodyB: particles[(i - 1) * rows + j],
              stiffness: 0.5,
            });
            constraints.push(constraint);
          }
          if (j > 0) {
            const constraint = Matter.Constraint.create({
              bodyA: particle,
              bodyB: particles[i * rows + (j - 1)],
              stiffness: 0.5,
            });
            constraints.push(constraint);
          }
        }
      }

      Matter.Composite.add(engine.world, constraints);

      // Pin top row
      for (let i = 0; i < columns; i += 4) {
        particles[i * rows].isStatic = true;
      }
    } else if (simType === "fluid") {
      // Fluid particles
      for (let i = 0; i < 50; i++) {
        const particle = Matter.Bodies.circle(
          Math.random() * width,
          Math.random() * 200,
          5,
          {
            render: { fillStyle: "#3b82f6" },
            restitution: 0.5,
            friction: 0.1,
          }
        );
        Matter.Composite.add(engine.world, particle);
      }
    } else if (simType === "particles") {
      // Particle explosion
      for (let i = 0; i < 30; i++) {
        const angle = (i / 30) * Math.PI * 2;
        const velocity = 5 + Math.random() * 5;
        const particle = Matter.Bodies.circle(width / 2, height / 2, 8, {
          render: {
            fillStyle: `hsl(${(i / 30) * 360}, 70%, 60%)`,
          },
        });
        Matter.Body.setVelocity(particle, {
          x: Math.cos(angle) * velocity,
          y: Math.sin(angle) * velocity,
        });
        Matter.Composite.add(engine.world, particle);
      }
    }

    // Run engine and renderer
    Matter.Render.run(render);
    Matter.Engine.run(engine);

    return () => {
      Matter.Render.stop(render);
      Matter.Engine.clear(engine);
    };
  }, [simType]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          ⚛️ Physics Simulation (16 estilos)
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Corpos rígidos, soft body, tecido, fluidos e partículas
        </p>

        <canvas
          ref={canvasRef}
          className="w-full h-64 bg-gray-900/50 rounded-xl"
        />

        <div className="grid grid-cols-3 gap-2 mt-6">
          {simulations.map((sim) => (
            <button
              key={sim.id}
              onClick={() => setSimType(sim.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                simType === sim.id
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {sim.emoji} {sim.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
