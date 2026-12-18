import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

type VizType = "network" | "sort" | "wave" | "mandelbrot" | "lorenz";

export default function ScienceVisualizationDemo() {
  const svgRef = useRef<SVGSVGElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [vizType, setVizType] = useState<VizType>("network");

  const visualizations = [
    { id: "network" as const, name: "Network Graph", emoji: "🕸️" },
    { id: "sort" as const, name: "Sorting Algorithm", emoji: "📊" },
    { id: "wave" as const, name: "Wave Interference", emoji: "🌊" },
    { id: "mandelbrot" as const, name: "Mandelbrot Set", emoji: "🌀" },
    { id: "lorenz" as const, name: "Lorenz Attractor", emoji: "🦋" },
  ];

  useEffect(() => {
    if (vizType === "network" && svgRef.current) {
      // Network Graph with D3 force simulation
      const svg = d3.select(svgRef.current);
      svg.selectAll("*").remove();

      const width = svgRef.current.clientWidth;
      const height = 256;

      const nodes = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        group: Math.floor(Math.random() * 3),
      }));

      const links = Array.from({ length: 50 }, () => ({
        source: Math.floor(Math.random() * nodes.length),
        target: Math.floor(Math.random() * nodes.length),
      }));

      const simulation = d3
        .forceSimulation(nodes as any)
        .force(
          "link",
          d3.forceLink(links).id((d: any) => d.id).distance(50)
        )
        .force("charge", d3.forceManyBody().strength(-100))
        .force("center", d3.forceCenter(width / 2, height / 2));

      const link = svg
        .append("g")
        .selectAll("line")
        .data(links)
        .join("line")
        .attr("stroke", "#4b5563")
        .attr("stroke-opacity", 0.6);

      const node = svg
        .append("g")
        .selectAll("circle")
        .data(nodes)
        .join("circle")
        .attr("r", 8)
        .attr("fill", (d: any) => ["#3b82f6", "#ec4899", "#10b981"][d.group]);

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
    } else if (vizType === "sort" && canvasRef.current) {
      // Sorting Algorithm Visualization
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;

      const array = Array.from({ length: 50 }, () => Math.random() * height);
      let i = 0;
      let j = 0;

      const draw = () => {
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, width, height);

        const barWidth = width / array.length;

        array.forEach((val, idx) => {
          const hue = (val / height) * 240;
          ctx.fillStyle = `hsl(${hue}, 70%, 60%)`;
          ctx.fillRect(idx * barWidth, height - val, barWidth - 1, val);
        });

        // Bubble sort step
        if (j < array.length - i - 1) {
          if (array[j] > array[j + 1]) {
            [array[j], array[j + 1]] = [array[j + 1], array[j]];
          }
          j++;
        } else {
          j = 0;
          i++;
          if (i >= array.length) {
            i = 0;
            array.sort(() => Math.random() - 0.5);
          }
        }

        requestAnimationFrame(draw);
      };
      draw();
    } else if (vizType === "wave" && canvasRef.current) {
      // Wave Interference
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;

      let time = 0;

      const draw = () => {
        const imageData = ctx.createImageData(width, height);
        const data = imageData.data;

        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const dx1 = x - width / 3;
            const dy1 = y - height / 2;
            const dist1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);

            const dx2 = x - (2 * width) / 3;
            const dy2 = y - height / 2;
            const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

            const wave1 = Math.sin(dist1 * 0.05 - time);
            const wave2 = Math.sin(dist2 * 0.05 - time);
            const interference = (wave1 + wave2) / 2;

            const idx = (y * width + x) * 4;
            const color = (interference + 1) * 127;
            data[idx] = color;
            data[idx + 1] = color * 0.5;
            data[idx + 2] = 255 - color;
            data[idx + 3] = 255;
          }
        }

        ctx.putImageData(imageData, 0, 0);
        time += 0.1;
        requestAnimationFrame(draw);
      };
      draw();
    } else if (vizType === "mandelbrot" && canvasRef.current) {
      // Mandelbrot Set
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;

      const maxIter = 100;
      const imageData = ctx.createImageData(width, height);

      for (let px = 0; px < width; px++) {
        for (let py = 0; py < height; py++) {
          let x0 = (px / width) * 3.5 - 2.5;
          let y0 = (py / height) * 2 - 1;
          let x = 0;
          let y = 0;
          let iteration = 0;

          while (x * x + y * y <= 4 && iteration < maxIter) {
            const xTemp = x * x - y * y + x0;
            y = 2 * x * y + y0;
            x = xTemp;
            iteration++;
          }

          const idx = (py * width + px) * 4;
          const color = iteration === maxIter ? 0 : (iteration / maxIter) * 255;
          imageData.data[idx] = color;
          imageData.data[idx + 1] = color * 0.5;
          imageData.data[idx + 2] = 255 - color;
          imageData.data[idx + 3] = 255;
        }
      }
      ctx.putImageData(imageData, 0, 0);
    } else if (vizType === "lorenz" && canvasRef.current) {
      // Lorenz Attractor
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;

      let x = 0.1;
      let y = 0;
      let z = 0;
      const dt = 0.01;
      const sigma = 10;
      const rho = 28;
      const beta = 8 / 3;

      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, width, height);

      const draw = () => {
        for (let i = 0; i < 100; i++) {
          const dx = (sigma * (y - x)) * dt;
          const dy = (x * (rho - z) - y) * dt;
          const dz = (x * y - beta * z) * dt;

          x += dx;
          y += dy;
          z += dz;

          const px = (x + 25) * (width / 50);
          const py = (z - 25) * (height / 50);

          ctx.fillStyle = `hsl(${(z / 50) * 360}, 70%, 60%)`;
          ctx.fillRect(px, py, 2, 2);
        }

        requestAnimationFrame(draw);
      };
      draw();
    }
  }, [vizType]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gray-800/50 border border-gray-700/50 p-6">
        <h3 className="text-lg font-semibold text-gray-200 mb-4">
          🔬 Science Visualization (12 estilos)
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Grafos de rede, algoritmos de ordenação, interferência de ondas, fractais e atratores estranhos
        </p>

        {vizType === "network" ? (
          <svg
            ref={svgRef}
            className="w-full h-64 bg-gray-900/50 rounded-xl"
          />
        ) : (
          <canvas
            ref={canvasRef}
            className="w-full h-64 bg-gray-900/50 rounded-xl"
          />
        )}

        <div className="grid grid-cols-3 gap-2 mt-6">
          {visualizations.map((viz) => (
            <button
              key={viz.id}
              onClick={() => setVizType(viz.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                vizType === viz.id
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {viz.emoji} {viz.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
