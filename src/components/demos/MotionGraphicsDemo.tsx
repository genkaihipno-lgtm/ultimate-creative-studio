import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type Style = "kinetic" | "logo" | "morph" | "line" | "parallax" | "infographic";

export default function MotionGraphicsDemo() {
  const [activeStyle, setActiveStyle] = useState<Style>("kinetic");
  const containerRef = useRef<HTMLDivElement>(null);

  const styles = [
    { id: "kinetic" as const, name: "Kinetic Typography", emoji: "🔤" },
    { id: "logo" as const, name: "Logo Reveal", emoji: "✨" },
    { id: "morph" as const, name: "Shape Morphing", emoji: "🔄" },
    { id: "line" as const, name: "Line Drawing", emoji: "✏️" },
    { id: "parallax" as const, name: "Parallax", emoji: "🏔️" },
    { id: "infographic" as const, name: "Infographic", emoji: "📊" },
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    // Kill previous animations
    gsap.killTweensOf(containerRef.current.children);

    if (activeStyle === "kinetic") {
      // Kinetic Typography
      const letters = containerRef.current.querySelectorAll(".letter");
      gsap.fromTo(
        letters,
        { y: 100, opacity: 0, rotation: -10 },
        {
          y: 0,
          opacity: 1,
          rotation: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: "back.out(1.7)",
          repeat: -1,
          yoyo: true,
        }
      );
    } else if (activeStyle === "logo") {
      // Logo Reveal
      const pieces = containerRef.current.querySelectorAll(".piece");
      gsap.fromTo(
        pieces,
        { scale: 0, opacity: 0, rotation: 180 },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 1,
          stagger: 0.1,
          ease: "elastic.out(1, 0.5)",
          repeat: -1,
          yoyo: true,
        }
      );
    } else if (activeStyle === "morph") {
      // Shape Morphing
      const shape = containerRef.current.querySelector(".morph-shape");
      if (shape) {
        gsap.to(shape, {
          borderRadius: "50%",
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut",
        });
      }
    } else if (activeStyle === "line") {
      // Line Drawing
      const path = containerRef.current.querySelector(".line-path");
      if (path) {
        const length = (path as SVGPathElement).getTotalLength();
        gsap.fromTo(
          path,
          { strokeDasharray: length, strokeDashoffset: length },
          {
            strokeDashoffset: 0,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
          }
        );
      }
    } else if (activeStyle === "parallax") {
      // Parallax
      const layers = containerRef.current.querySelectorAll(".parallax-layer");
      gsap.to(layers, {
        x: (i: number) => (i + 1) * 50,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    } else if (activeStyle === "infographic") {
      // Infographic
      const bars = containerRef.current.querySelectorAll(".bar");
      gsap.fromTo(
        bars,
        { height: 0 },
        {
          height: (i: number) => `${30 + i * 15}%`,
          duration: 1.5,
          stagger: 0.1,
          ease: "power2.out",
          repeat: -1,
          yoyo: true,
        }
      );
    }
  }, [activeStyle]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          🎬 Motion Graphics (16 estilos)
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Tipografia cinética, morphing, line drawing, parallax e mais
        </p>

        <div
          ref={containerRef}
          className="relative h-64 bg-gray-900/50 rounded-xl overflow-hidden flex items-center justify-center"
        >
          {activeStyle === "kinetic" && (
            <div className="flex gap-2">
              {"MOTION".split("").map((letter, i) => (
                <span
                  key={i}
                  className="letter text-6xl font-bold bg-gradient-to-br from-blue-400 to-purple-500 bg-clip-text text-transparent"
                >
                  {letter}
                </span>
              ))}
            </div>
          )}

          {activeStyle === "logo" && (
            <div className="flex gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="piece w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-lg"
                />
              ))}
            </div>
          )}

          {activeStyle === "morph" && (
            <div className="morph-shape w-32 h-32 bg-gradient-to-br from-green-400 to-blue-500" />
          )}

          {activeStyle === "line" && (
            <svg className="w-full h-full" viewBox="0 0 400 200">
              <path
                className="line-path"
                d="M 50 100 Q 150 50, 200 100 T 350 100"
                stroke="#8b5cf6"
                strokeWidth="4"
                fill="none"
              />
            </svg>
          )}

          {activeStyle === "parallax" && (
            <div className="relative w-full h-full">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="parallax-layer absolute inset-0 flex items-center justify-center"
                  style={{ opacity: 1 - i * 0.3 }}
                >
                  <div
                    className="rounded-full bg-gradient-to-br from-blue-500 to-purple-500"
                    style={{
                      width: `${100 - i * 20}px`,
                      height: `${100 - i * 20}px`,
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {activeStyle === "infographic" && (
            <div className="flex items-end gap-4 h-full p-8">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bar flex-1 bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg"
                />
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 mt-6">
          {styles.map((style) => (
            <button
              key={style.id}
              onClick={() => setActiveStyle(style.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                activeStyle === style.id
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
