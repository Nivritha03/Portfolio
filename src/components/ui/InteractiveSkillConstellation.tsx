"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Network, Sparkles, Zap, Layers, RefreshCw } from "lucide-react";
import { usePortfolioTheme } from "@/context/ThemeContext";

interface SkillNode {
  id: string;
  name: string;
  category: "Languages" | "AI & ML" | "Full Stack" | "Data & Cloud";
  level: number; // 0 - 100
  description: string;
  // Dynamic physics simulation coordinates
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  connections: string[];
}

const RAW_SKILLS: Omit<SkillNode, "x" | "y" | "vx" | "vy" | "radius">[] = [
  // AI, LLM & Multi-Agent
  { id: "python", name: "Python", category: "Languages", level: 96, connections: ["ml", "dl", "rag", "pytorch", "agents"], description: "Primary backbone for AI modeling, distributed pipelines, and scientific computing." },
  { id: "gemini", name: "Gemini AI", category: "AI & ML", level: 95, connections: ["agents", "rag", "llm"], description: "Multimodal Gemini API integration used across AppGenie, ForgeSafe AI, and ExportReach AI." },
  { id: "agents", name: "Multi-Agent AI", category: "AI & ML", level: 94, connections: ["gemini", "rag", "llm", "spring"], description: "Autonomous multi-agent architectures powering PrepMind AI, ForgeSafe AI, and AI Virtual Professor." },
  { id: "llm", name: "LLMs & Prompting", category: "AI & ML", level: 95, connections: ["dl", "rag", "agents", "gemini"], description: "Structured output generation, dynamic schema crafting, and autonomous reasoning." },
  { id: "rag", name: "RAG Systems", category: "AI & ML", level: 93, connections: ["llm", "agents", "python", "gemini"], description: "Knowledge graph retrieval, semantic chunking, and industrial hazard indexing." },
  { id: "ml", name: "Machine Learning", category: "AI & ML", level: 93, connections: ["python", "dl", "shap"], description: "Random Forests, predictive modeling, and lead scoring pipelines." },
  { id: "dl", name: "Deep Learning", category: "AI & ML", level: 91, connections: ["ml", "pytorch", "tf", "llm"], description: "CNNs, Transformer attention blocks, and medical imaging segmentation." },
  { id: "pytorch", name: "PyTorch", category: "AI & ML", level: 90, connections: ["dl", "python", "llm"], description: "Dynamic tensor computation, fine-tuning, and neural classification." },
  { id: "shap", name: "Explainable AI (SHAP)", category: "AI & ML", level: 91, connections: ["ml", "dl", "python"], description: "SHAP and LIME interpretability techniques used in FetalSense AI and Breast Tumor Classifier." },
  { id: "tf", name: "TensorFlow & Keras", category: "AI & ML", level: 86, connections: ["dl", "python"], description: "High-level neural layers, model validation, and production model export." },
  { id: "cv", name: "Computer Vision", category: "AI & ML", level: 89, connections: ["dl", "python"], description: "Digital twins, micro-deformation detection, and hazard detection in ForgeSafe & StructAI." },

  // Full Stack & Java
  { id: "java", name: "Java 17+", category: "Languages", level: 94, connections: ["spring", "jpa", "websockets"], description: "Concurrency, robust object-oriented system design, and high-performance services." },
  { id: "spring", name: "Spring Boot 3", category: "Full Stack", level: 93, connections: ["java", "postgres", "docker", "websockets", "agents"], description: "Enterprise REST endpoints, Spring Security, low-latency queues, and microservices in Sentinel & Collab-Sphere." },
  { id: "websockets", name: "WebSockets", category: "Full Stack", level: 92, connections: ["spring", "react", "java"], description: "Real-time bi-directional streaming for Sentinel threat radar and Collab-Sphere digital whiteboard." },
  { id: "jpa", name: "Hibernate / JPA", category: "Full Stack", level: 88, connections: ["java", "spring", "postgres"], description: "Relational entity mapping, connection pooling, and transactional data access." },
  { id: "postgres", name: "PostgreSQL", category: "Data & Cloud", level: 90, connections: ["spring", "jpa", "mongo"], description: "ACID transactions, relational schemas, indexing, and complex aggregations." },

  // Web & Frontend
  { id: "ts", name: "TypeScript", category: "Languages", level: 93, connections: ["react", "next"], description: "Type-safe engineering across AppGenie, Sentinel, and AetherOps." },
  { id: "react", name: "React 19", category: "Full Stack", level: 95, connections: ["ts", "next", "tailwind", "websockets"], description: "Custom hooks, reactive states, and high-framerate dashboards." },
  { id: "next", name: "Next.js", category: "Full Stack", level: 94, connections: ["react", "tailwind", "docker"], description: "App router, SSR/SSG/ISR caching, Turbopack, and Edge API runtimes in CommitPulse." },
  { id: "tailwind", name: "Tailwind CSS", category: "Full Stack", level: 96, connections: ["react", "next"], description: "Utility-first design systems, responsive glassmorphism, and fluid UI state." },
  { id: "mongo", name: "MongoDB Atlas", category: "Data & Cloud", level: 90, connections: ["spring", "docker", "express"], description: "Document schemas, Atlas aggregation pipelines, and high-throughput time-series." },
  { id: "express", name: "Express & Node", category: "Full Stack", level: 91, connections: ["mongo", "react"], description: "MERN stack application backends with authentication in Synthesia Music Player." },

  // Cloud, Automation & DevOps
  { id: "docker", name: "Docker", category: "Data & Cloud", level: 88, connections: ["spring", "next", "aws"], description: "Containerized environments, multi-stage images, and service orchestration." },
  { id: "playwright", name: "Playwright Automation", category: "Data & Cloud", level: 90, connections: ["python"], description: "Browser automation framework for job application pipelines and scraping." },
  { id: "aws", name: "AWS Cloud", category: "Data & Cloud", level: 85, connections: ["docker"], description: "S3, EC2 instances, Lambda serverless, and cloud deployments." },
  { id: "azure", name: "Azure AI & ML", category: "Data & Cloud", level: 86, connections: ["cv", "ml"], description: "Azure Vision and Azure Machine Learning for satellite micro-deformation analysis in StructAI." },
];

export function InteractiveSkillConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { accentHex } = usePortfolioTheme();

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedNode, setSelectedNode] = useState<SkillNode | null>(null);
  const [hoveredNode, setHoveredNode] = useState<SkillNode | null>(null);

  // Initialize nodes with random positions within canvas boundaries
  const nodesRef = useRef<SkillNode[]>([]);
  const draggedNodeRef = useRef<SkillNode | null>(null);
  const mousePosRef = useRef<{ x: number; y: number }>({ x: -1000, y: -1000 });

  const categories = ["All", "AI & ML", "Languages", "Full Stack", "Data & Cloud"];

  // Initialize nodes once with distributed positions
  useEffect(() => {
    const width = 800;
    const height = 500;
    
    // Group positions loosely by category for organic clusters
    const clusterCenters: Record<string, { x: number; y: number }> = {
      "AI & ML": { x: width * 0.28, y: height * 0.45 },
      "Languages": { x: width * 0.50, y: height * 0.25 },
      "Full Stack": { x: width * 0.72, y: height * 0.45 },
      "Data & Cloud": { x: width * 0.50, y: height * 0.75 },
    };

    nodesRef.current = RAW_SKILLS.map((item, idx) => {
      const center = clusterCenters[item.category] || { x: width / 2, y: height / 2 };
      const angle = (idx * 0.7) + Math.random() * 0.5;
      const dist = 40 + Math.random() * 80;

      return {
        ...item,
        x: center.x + Math.cos(angle) * dist,
        y: center.y + Math.sin(angle) * dist,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: item.level > 92 ? 22 : item.level > 88 ? 18 : 15,
      };
    });

    setSelectedNode(nodesRef.current[0]);
  }, []);

  // Main canvas animation and particle physics loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      const nodes = nodesRef.current;
      const hovered = hoveredNode;
      const selected = selectedNode;

      // 1. Physics Step: subtle drift, gentle boundary bounce, and repulsive forces
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        if (a !== draggedNodeRef.current) {
          // Gentle ambient drift
          a.x += a.vx;
          a.y += a.vy;

          // Soft boundary containment
          const padding = a.radius + 15;
          if (a.x < padding) { a.x = padding; a.vx *= -1; }
          if (a.x > width - padding) { a.x = width - padding; a.vx *= -1; }
          if (a.y < padding) { a.y = padding; a.vy *= -1; }
          if (a.y > height - padding) { a.y = height - padding; a.vy *= -1; }

          // Repulsive force between close nodes
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const minDist = a.radius + b.radius + 35;

            if (dist < minDist && dist > 0) {
              const force = (minDist - dist) / dist * 0.04;
              a.vx -= dx * force;
              a.vy -= dy * force;
              b.vx += dx * force;
              b.vy += dy * force;
            }
          }

          // Friction damping
          a.vx *= 0.96;
          a.vy *= 0.96;
        }
      }

      // 2. Draw Connections / Synapse Lines
      ctx.lineWidth = 1;
      nodes.forEach((node) => {
        node.connections.forEach((connId) => {
          const target = nodes.find((n) => n.id === connId);
          if (!target) return;

          const isHighlighted =
            (hovered && (hovered.id === node.id || hovered.id === target.id)) ||
            (selected && (selected.id === node.id || selected.id === target.id));

          const matchesCategory =
            activeCategory === "All" ||
            (node.category === activeCategory && target.category === activeCategory);

          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);

          if (isHighlighted) {
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 2.5;
            ctx.stroke();

            // Animated traveling pulse packet along highlighted synapse
            const t = (Date.now() / 1200) % 1;
            const px = node.x + (target.x - node.x) * t;
            const py = node.y + (target.y - node.y) * t;
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(px, py, 3, 0, Math.PI * 2);
            ctx.fill();
          } else if (matchesCategory) {
            ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
            ctx.lineWidth = 1;
            ctx.stroke();
          } else {
            ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        });
      });

      // 3. Draw Nodes
      nodes.forEach((node) => {
        const isSelected = selected?.id === node.id;
        const isHovered = hovered?.id === node.id;
        const isConnected =
          hovered &&
          (node.connections.includes(hovered.id) || hovered.connections.includes(node.id));
        const matchesCategory = activeCategory === "All" || node.category === activeCategory;

        // Outer Glow for Selected or Hovered
        if (isSelected || isHovered) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 10, 0, Math.PI * 2);
          ctx.fillStyle = isSelected ? "rgba(255, 255, 255, 0.15)" : `${accentHex}30`;
          ctx.fill();
        }

        // Main Node Body
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);

        if (isSelected) {
          ctx.fillStyle = "#ffffff";
          ctx.fill();
          ctx.strokeStyle = accentHex;
          ctx.lineWidth = 3;
          ctx.stroke();
        } else if (isHovered || isConnected) {
          ctx.fillStyle = "#1e2029";
          ctx.fill();
          ctx.strokeStyle = accentHex;
          ctx.lineWidth = 2.5;
          ctx.stroke();
        } else if (matchesCategory) {
          ctx.fillStyle = "#12131a";
          ctx.fill();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else {
          ctx.fillStyle = "#0c0d12";
          ctx.fill();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Center Pulsing Core
        ctx.beginPath();
        ctx.arc(node.x, node.y, isSelected ? 4 : 3, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? "#000000" : (isHovered || isConnected) ? accentHex : "rgba(255, 255, 255, 0.6)";
        ctx.fill();

        // Node Text Label
        ctx.font = isSelected ? "bold 12px monospace" : "11px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";

        const textY = node.y + node.radius + 6;

        if (isSelected) {
          ctx.fillStyle = "#ffffff";
          ctx.fillText(node.name, node.x, textY);
        } else if (isHovered || isConnected) {
          ctx.fillStyle = accentHex;
          ctx.fillText(node.name, node.x, textY);
        } else if (matchesCategory) {
          ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
          ctx.fillText(node.name, node.x, textY);
        } else {
          ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
          ctx.fillText(node.name, node.x, textY);
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [activeCategory, selectedNode, hoveredNode, accentHex]);

  // Mouse & Touch Interaction Handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clicked = nodesRef.current.find((n) => {
      const dist = Math.hypot(n.x - x, n.y - y);
      return dist <= n.radius + 10;
    });

    if (clicked) {
      draggedNodeRef.current = clicked;
      setSelectedNode(clicked);
      canvas.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mousePosRef.current = { x, y };

    if (draggedNodeRef.current) {
      draggedNodeRef.current.x = x;
      draggedNodeRef.current.y = y;
      draggedNodeRef.current.vx = 0;
      draggedNodeRef.current.vy = 0;
    } else {
      const hovered = nodesRef.current.find((n) => {
        const dist = Math.hypot(n.x - x, n.y - y);
        return dist <= n.radius + 10;
      });
      setHoveredNode(hovered || null);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (draggedNodeRef.current && canvas) {
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // Safe capture release fallback
      }
    }
    draggedNodeRef.current = null;
  };

  const handleResetCluster = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    nodesRef.current.forEach((n, idx) => {
      n.x = width * 0.2 + (idx % 5) * (width * 0.15) + (Math.random() - 0.5) * 40;
      n.y = height * 0.2 + Math.floor(idx / 5) * (height * 0.2) + (Math.random() - 0.5) * 40;
      n.vx = (Math.random() - 0.5) * 0.5;
      n.vy = (Math.random() - 0.5) * 0.5;
    });
  };

  return (
    <div className="relative w-full rounded-3xl border border-white/10 bg-[#0c0d12]/95 backdrop-blur-2xl p-6 md:p-8 overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.8)]">
      
      {/* Top Header & Interactive Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[var(--accent-primary,#FFD700)] mb-2">
            <Network className="w-3.5 h-3.5" />
            <span>NEURAL KNOWLEDGE GRAPH • INTERACTIVE PHYSICS</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white font-space">
            Skill Constellation
          </h3>
          <p className="text-xs text-gray-400 font-mono mt-1">
            Click to inspect synapses or drag any star node across the neural network.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? "bg-white text-black font-bold shadow-lg"
                  : "bg-white/5 text-gray-400 border border-white/10 hover:border-white/30 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}

          <button
            onClick={handleResetCluster}
            className="p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all cursor-pointer"
            title="Re-balance Constellation Cluster"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div className="relative w-full h-[450px] sm:h-[500px] rounded-2xl bg-[#07080b] border border-white/10 overflow-hidden cursor-grab active:cursor-grabbing">
        {/* Subtle grid and ambient backdrop */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />
        
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="w-full h-full block touch-none"
        />

        <div className="absolute bottom-3 left-4 pointer-events-none text-[10px] font-mono uppercase tracking-widest text-white/40 bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm">
          Drag nodes • Click to inspect telemetry
        </div>
      </div>

      {/* Selected Node Telemetry HUD Panel */}
      <AnimatePresence mode="wait">
        {selectedNode && (
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-6 p-5 md:p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold text-white font-space">
                  {selectedNode.name}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-gray-300 font-mono">
                  {selectedNode.category}
                </span>
              </div>
              <p className="text-sm text-gray-300 max-w-2xl leading-relaxed">
                {selectedNode.description}
              </p>
            </div>

            <div className="flex items-center gap-6 shrink-0">
              <div>
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">
                  Proficiency Index
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: accentHex }}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedNode.level}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                  <span className="font-mono text-sm font-bold text-white">
                    {selectedNode.level}%
                  </span>
                </div>
              </div>

              <div className="border-l border-white/10 pl-6 hidden sm:block">
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">
                  Synapses
                </div>
                <span className="font-mono text-sm text-white font-bold">
                  {selectedNode.connections.length} Links
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
