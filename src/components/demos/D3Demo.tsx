import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

export default function D3Demo() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [nodeCount, setNodeCount] = useState(50);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = svgRef.current.clientWidth;
    const height = 400;

    svg.attr("viewBox", `0 0 ${width} ${height}`);

    // Generate random nodes
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      id: i,
      group: Math.floor(Math.random() * 3),
    }));

    // Generate random links
    const links = Array.from({ length: nodeCount * 2 }, () => ({
      source: Math.floor(Math.random() * nodeCount),
      target: Math.floor(Math.random() * nodeCount),
    }));

    // Create force simulation
    const simulation = d3
      .forceSimulation(nodes as any)
      .force(
        "link",
        d3.forceLink(links).id((d: any) => d.id).distance(50)
      )
      .force("charge", d3.forceManyBody().strength(-100))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(10));

    // Draw links
    const link = svg
      .append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", "#4b5563")
      .attr("stroke-opacity", 0.6)
      .attr("stroke-width", 1);

    // Draw nodes
    const colors = ["#3b82f6", "#ec4899", "#10b981"];
    const node = svg
      .append("g")
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("r", 8)
      .attr("fill", (d: any) => colors[d.group])
      .attr("stroke", "#fff")
      .attr("stroke-width", 1.5)
      .style("cursor", "grab");

    // Add drag behavior
    const dragBehavior = d3.drag<any, any>()
      .on("start", (event: any, d: any) => {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on("drag", (event: any, d: any) => {
        d.fx = event.x;
        d.fy = event.y;
      })
      .on("end", (event: any, d: any) => {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      });

    node.call(dragBehavior as any);

    // Update positions on each tick
    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node.attr("cx", (d: any) => d.x).attr("cy", (d: any) => d.y);
    });

    return () => {
      simulation.stop();
    };
  }, [nodeCount]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          📊 D3.js — Visualização Científica
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Grafo de força interativo com física de simulação — arraste os nós!
        </p>

        <svg
          ref={svgRef}
          className="w-full rounded-xl bg-gray-900/50"
          style={{ height: "400px" }}
        />

        <div className="space-y-4 mt-6">
          <div className="space-y-2">
            <label className="text-xs text-gray-400 flex justify-between">
              <span>Número de Nós</span>
              <span className="text-indigo-400 font-mono">{nodeCount}</span>
            </label>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={nodeCount}
              onChange={(e) => setNodeCount(parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-blue-500/20 border border-blue-500/30 p-3">
              <div className="text-2xl font-bold text-blue-400">{nodeCount}</div>
              <div className="text-xs text-gray-400">Nós</div>
            </div>
            <div className="rounded-lg bg-pink-500/20 border border-pink-500/30 p-3">
              <div className="text-2xl font-bold text-pink-400">{nodeCount * 2}</div>
              <div className="text-xs text-gray-400">Conexões</div>
            </div>
            <div className="rounded-lg bg-green-500/20 border border-green-500/30 p-3">
              <div className="text-2xl font-bold text-green-400">3</div>
              <div className="text-xs text-gray-400">Grupos</div>
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-500 mt-4">
          💡 Arraste os nós para interagir com a simulação de forças
        </p>
      </div>

      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-sm font-semibold text-gray-400 mb-3">Código</h3>
        <pre className="text-xs text-gray-300 bg-gray-900/50 rounded-lg p-4 overflow-x-auto">
          {`import * as d3 from 'd3';

// Criar simulação de forças
const simulation = d3.forceSimulation(nodes)
  .force("link", d3.forceLink(links).distance(50))
  .force("charge", d3.forceManyBody().strength(-100))
  .force("center", d3.forceCenter(width/2, height/2))
  .force("collision", d3.forceCollide().radius(10));

// Atualizar posições
simulation.on("tick", () => {
  link.attr("x1", d => d.source.x)
      .attr("y1", d => d.source.y)
      .attr("x2", d => d.target.x)
      .attr("y2", d => d.target.y);
  
  node.attr("cx", d => d.x)
      .attr("cy", d => d.y);
});

// Drag interativo
node.call(d3.drag()
  .on("start", dragstarted)
  .on("drag", dragged)
  .on("end", dragended));`}
        </pre>
      </div>
    </div>
  );
}
