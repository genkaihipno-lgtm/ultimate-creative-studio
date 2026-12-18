import { useState, useRef } from "react";
import { CreateMLCEngine } from "@mlc-ai/web-llm";

export default function WebLLMDemo() {
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isEngineReady, setIsEngineReady] = useState(false);
  const engineRef = useRef<any>(null);

  const initEngine = async () => {
    setIsLoading(true);
    try {
      engineRef.current = await CreateMLCEngine("Llama-3.2-3B-Instruct-q4f16_1-MLC", {
        initProgressCallback: (progress: any) => {
          console.log("Loading progress:", progress);
        },
      });
      setIsEngineReady(true);
    } catch (error) {
      console.error("Failed to initialize LLM:", error);
      alert("Erro ao carregar o modelo. Verifique se seu navegador suporta WebGPU.");
    }
    setIsLoading(false);
  };

  const sendMessage = async () => {
    if (!input.trim() || !engineRef.current) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const reply = await engineRef.current.chat.completions.create({
        messages: [...messages, userMessage],
      });

      const assistantMessage = {
        role: "assistant",
        content: reply.choices[0].message.content,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Error generating response:", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Erro ao gerar resposta." },
      ]);
    }

    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          🤖 WebLLM — ChatGPT no Browser
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Rodando Llama 3.2 3B localmente com WebGPU — 100% privado, sem servidor!
        </p>

        {!isEngineReady ? (
          <button
            onClick={initEngine}
            disabled={isLoading}
            className="w-full rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4 text-sm font-semibold text-white hover:from-purple-600 hover:to-pink-700 transition-all disabled:opacity-50"
          >
            {isLoading ? "⏳ Carregando Modelo..." : "🚀 Iniciar LLM (Llama 3.2 3B)"}
          </button>
        ) : (
          <div className="space-y-4">
            <div className="h-96 overflow-y-auto rounded-xl bg-gray-900/50 p-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-xl px-4 py-2 ${
                      msg.role === "user"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-700 text-gray-200"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-700 rounded-xl px-4 py-2 text-gray-400">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Digite sua mensagem..."
                className="flex-1 rounded-xl bg-gray-700 px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={sendMessage}
                disabled={isLoading || !input.trim()}
                className="rounded-xl bg-purple-500 px-6 py-3 text-sm font-semibold text-white hover:bg-purple-600 transition-colors disabled:opacity-50"
              >
                Enviar
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-sm font-semibold text-gray-400 mb-3">Código</h3>
        <pre className="text-xs text-gray-300 bg-gray-900/50 rounded-lg p-4 overflow-x-auto">
          {`import { CreateMLCEngine } from "@mlc-ai/web-llm";

// Carregar Llama 3.2 3B no browser!
const engine = await CreateMLCEngine(
  "Llama-3.2-3B-Instruct-q4f16_1-MLC"
);

// Chat completion
const reply = await engine.chat.completions.create({
  messages: [
    { role: "user", content: "Hello!" }
  ]
});

console.log(reply.choices[0].message.content);`}
        </pre>
      </div>
    </div>
  );
}
