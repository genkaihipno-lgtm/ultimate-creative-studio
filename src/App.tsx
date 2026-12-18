import { useState } from "react";
import { Sparkles } from "lucide-react";
import MotionGraphicsDemo from "./components/demos/MotionGraphicsDemo";
import PhysicsSimulationDemo from "./components/demos/PhysicsSimulationDemo";
import GenerativeArtDemo from "./components/demos/GenerativeArtDemo";
import DigitalEffectsDemo from "./components/demos/DigitalEffectsDemo";
import ArtisticStylesDemo from "./components/demos/ArtisticStylesDemo";
import ScienceVisualizationDemo from "./components/demos/ScienceVisualizationDemo";
import ParticleEffectsDemo from "./components/demos/ParticleEffectsDemo";
import CharacterAnimationDemo from "./components/demos/CharacterAnimationDemo";
import ThreeJSDemo from "./components/demos/ThreeJSDemo";
import ProceduralDemo from "./components/demos/ProceduralDemo";
import WebLLMDemo from "./components/demos/WebLLMDemo";
import OpenTypeDemo from "./components/demos/OpenTypeDemo";

type Category =
  | "motion"
  | "physics"
  | "generative"
  | "digital"
  | "artistic"
  | "science"
  | "particles"
  | "character"
  | "3d"
  | "procedural"
  | "ai"
  | "typography";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>("motion");

  const categories = [
    { id: "motion" as const, name: "Motion Graphics", emoji: "🎬", count: 16 },
    { id: "physics" as const, name: "Physics Sim", emoji: "⚛️", count: 16 },
    { id: "generative" as const, name: "Generative Art", emoji: "🎨", count: 21 },
    { id: "digital" as const, name: "Digital Effects", emoji: "💾", count: 10 },
    { id: "artistic" as const, name: "Artistic Styles", emoji: "🖌️", count: 10 },
    { id: "science" as const, name: "Science Viz", emoji: "🔬", count: 12 },
    { id: "particles" as const, name: "Particles", emoji: "✨", count: 8 },
    { id: "character" as const, name: "Characters", emoji: "👤", count: 9 },
    { id: "3d" as const, name: "3D Graphics", emoji: "🌐", count: 18 },
    { id: "procedural" as const, name: "Procedural", emoji: "🌍", count: 15 },
    { id: "ai" as const, name: "AI/LLM", emoji: "🤖", count: 5 },
    { id: "typography" as const, name: "Typography", emoji: "🔤", count: 8 },
  ];

  const totalStyles = categories.reduce((sum, cat) => sum + cat.count, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      {/* Header */}
      <header className="border-b border-gray-800/50 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-2">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Ultimate Animation Studio
              </h1>
              <p className="text-xs text-gray-500">
                {totalStyles}+ estilos de animação em código
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Category navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-xl p-4 text-left transition-all ${
                activeCategory === cat.id
                  ? "bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-2 border-blue-500/50 shadow-lg scale-105"
                  : "bg-gray-800/50 border-2 border-gray-700/50 hover:border-gray-600"
              }`}
            >
              <div className="text-3xl mb-2">{cat.emoji}</div>
              <div className="text-sm font-bold text-gray-200">{cat.name}</div>
              <div className="text-xs text-gray-500 mt-1">{cat.count} estilos</div>
            </button>
          ))}
        </div>

        {/* Demo content */}
        <div className="animate-fade-in">
          {activeCategory === "motion" && <MotionGraphicsDemo />}
          {activeCategory === "physics" && <PhysicsSimulationDemo />}
          {activeCategory === "generative" && <GenerativeArtDemo />}
          {activeCategory === "digital" && <DigitalEffectsDemo />}
          {activeCategory === "artistic" && <ArtisticStylesDemo />}
          {activeCategory === "science" && <ScienceVisualizationDemo />}
          {activeCategory === "particles" && <ParticleEffectsDemo />}
          {activeCategory === "character" && <CharacterAnimationDemo />}
          {activeCategory === "3d" && <ThreeJSDemo />}
          {activeCategory === "procedural" && <ProceduralDemo />}
          {activeCategory === "ai" && <WebLLMDemo />}
          {activeCategory === "typography" && <OpenTypeDemo />}
        </div>

        {/* Summary */}
        <div className="rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 p-6">
          <h2 className="text-xl font-bold text-gray-200 mb-4">
            🎨 {totalStyles}+ Estilos de Animação em Código
          </h2>
          <p className="text-sm text-gray-400 mb-4">
            Este projeto demonstra {totalStyles}+ estilos de animação organizados em 12 categorias principais.
            Cada categoria explora diferentes técnicas e bibliotecas para criar efeitos visuais impressionantes
            100% no browser.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="rounded-xl bg-gray-800/50 p-3">
              <div className="text-2xl font-bold text-blue-400">{totalStyles}+</div>
              <div className="text-xs text-gray-400">Estilos</div>
            </div>
            <div className="rounded-xl bg-gray-800/50 p-3">
              <div className="text-2xl font-bold text-purple-400">12</div>
              <div className="text-xs text-gray-400">Categorias</div>
            </div>
            <div className="rounded-xl bg-gray-800/50 p-3">
              <div className="text-2xl font-bold text-pink-400">100%</div>
              <div className="text-xs text-gray-400">Client-side</div>
            </div>
            <div className="rounded-xl bg-gray-800/50 p-3">
              <div className="text-2xl font-bold text-green-400">0</div>
              <div className="text-xs text-gray-400">Servidor</div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-center text-xs text-gray-600">
          <p>Ultimate Animation Studio • {totalStyles}+ estilos • 12 categorias • 100% client-side</p>
        </div>
      </footer>
    </div>
  );
}
