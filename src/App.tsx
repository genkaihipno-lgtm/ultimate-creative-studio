import { useState } from "react";
import WebLLMDemo from "./components/demos/WebLLMDemo";
import ProceduralDemo from "./components/demos/ProceduralDemo";
import D3Demo from "./components/demos/D3Demo";
import OpenTypeDemo from "./components/demos/OpenTypeDemo";
import { Sparkles } from "lucide-react";

type DemoTab = "webllm" | "procedural" | "d3" | "opentype";

export default function App() {
  const [activeTab, setActiveTab] = useState<DemoTab>("webllm");

  const tabs = [
    { id: "webllm" as const, label: "WebLLM", emoji: "🤖", description: "ChatGPT Local" },
    { id: "procedural" as const, label: "Procedural", emoji: "🌍", description: "Geração" },
    { id: "d3" as const, label: "D3.js", emoji: "📊", description: "Visualização" },
    { id: "opentype" as const, label: "OpenType", emoji: "🔤", description: "Tipografia" },
  ];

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
                Ultimate Creative Studio
              </h1>
              <p className="text-xs text-gray-500">IA + Geração Procedural + Visualização</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Tab navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl p-6 text-left transition-all ${
                activeTab === tab.id
                  ? "bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-2 border-blue-500/50 shadow-lg scale-105"
                  : "bg-gray-800/50 border-2 border-gray-700/50 hover:border-gray-600"
              }`}
            >
              <div className="text-4xl mb-2">{tab.emoji}</div>
              <div className="text-sm font-bold text-gray-200">{tab.label}</div>
              <div className="text-xs text-gray-500 mt-1">{tab.description}</div>
            </button>
          ))}
        </div>

        {/* Demo content */}
        <div className="animate-fade-in">
          {activeTab === "webllm" && <WebLLMDemo />}
          {activeTab === "procedural" && <ProceduralDemo />}
          {activeTab === "d3" && <D3Demo />}
          {activeTab === "opentype" && <OpenTypeDemo />}
        </div>

        {/* Summary */}
        <div className="rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 p-6">
          <h2 className="text-xl font-bold text-gray-200 mb-4">
            🚀 Tecnologias Revolucionárias Instaladas
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="rounded-xl bg-gray-800/50 p-4">
              <div className="text-3xl mb-2">🤖</div>
              <div className="text-sm font-bold text-purple-300">WebLLM</div>
              <div className="text-xs text-gray-400 mt-1">
                Llama 3.2 3B rodando no browser com WebGPU
              </div>
            </div>
            <div className="rounded-xl bg-gray-800/50 p-4">
              <div className="text-3xl mb-2">🌍</div>
              <div className="text-sm font-bold text-green-300">Simplex Noise</div>
              <div className="text-xs text-gray-400 mt-1">
                Geração procedural de terrenos e texturas
              </div>
            </div>
            <div className="rounded-xl bg-gray-800/50 p-4">
              <div className="text-3xl mb-2">📊</div>
              <div className="text-sm font-bold text-blue-300">D3.js</div>
              <div className="text-xs text-gray-400 mt-1">
                Visualizações científicas interativas
              </div>
            </div>
            <div className="rounded-xl bg-gray-800/50 p-4">
              <div className="text-3xl mb-2">🔤</div>
              <div className="text-sm font-bold text-yellow-300">OpenType.js</div>
              <div className="text-xs text-gray-400 mt-1">
                Tipografia cinética e manipulação de fontes
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-center text-xs text-gray-600">
          <p>Ultimate Creative Studio • 4 demos revolucionárias • 100% client-side • WebGPU</p>
        </div>
      </footer>
    </div>
  );
}
