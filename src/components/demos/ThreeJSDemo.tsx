import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type ThreeDStyle = "cube" | "sphere" | "torus" | "terrain" | "particles3d";

export default function ThreeJSDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<ThreeDStyle>("cube");

  const styles = [
    { id: "cube" as const, name: "Cube", emoji: "📦" },
    { id: "sphere" as const, name: "Sphere", emoji: "🌐" },
    { id: "torus" as const, name: "Torus", emoji: "🍩" },
    { id: "terrain" as const, name: "Terrain", emoji: "🏔️" },
    { id: "particles3d" as const, name: "Particles 3D", emoji: "✨" },
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = 256;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x3b82f6, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Object
    let mesh: THREE.Mesh;

    if (style === "cube") {
      const geometry = new THREE.BoxGeometry(2, 2, 2);
      const material = new THREE.MeshPhongMaterial({ color: 0x3b82f6 });
      mesh = new THREE.Mesh(geometry, material);
    } else if (style === "sphere") {
      const geometry = new THREE.SphereGeometry(1.5, 32, 32);
      const material = new THREE.MeshPhongMaterial({ color: 0x8b5cf6 });
      mesh = new THREE.Mesh(geometry, material);
    } else if (style === "torus") {
      const geometry = new THREE.TorusGeometry(1.5, 0.5, 16, 100);
      const material = new THREE.MeshPhongMaterial({ color: 0xec4899 });
      mesh = new THREE.Mesh(geometry, material);
    } else if (style === "terrain") {
      const geometry = new THREE.PlaneGeometry(10, 10, 50, 50);
      const positions = geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 2] = Math.random() * 0.5;
      }
      geometry.attributes.position.needsUpdate = true;
      const material = new THREE.MeshPhongMaterial({
        color: 0x10b981,
        wireframe: true,
      });
      mesh = new THREE.Mesh(geometry, material);
      mesh.rotation.x = -Math.PI / 2;
    } else {
      // Particles 3D
      const geometry = new THREE.BufferGeometry();
      const vertices = [];
      for (let i = 0; i < 1000; i++) {
        vertices.push(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10
        );
      }
      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(vertices, 3)
      );
      const material = new THREE.PointsMaterial({
        color: 0xfbbf24,
        size: 0.1,
      });
      mesh = new THREE.Points(geometry, material) as any;
    }

    scene.add(mesh);

    // Animation
    const animate = () => {
      requestAnimationFrame(animate);
      mesh.rotation.x += 0.01;
      mesh.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [style]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          🌐 3D Graphics (18 estilos)
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Cubo, esfera, torus, terreno procedural e partículas 3D
        </p>

        <div ref={containerRef} className="w-full h-64 bg-gray-900/50 rounded-xl" />

        <div className="grid grid-cols-3 gap-2 mt-6">
          {styles.map((s) => (
            <button
              key={s.id}
              onClick={() => setStyle(s.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                style === s.id
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {s.emoji} {s.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
