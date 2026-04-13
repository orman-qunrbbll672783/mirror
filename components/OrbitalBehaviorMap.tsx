"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useAnimationFrame } from "framer-motion";
import { insights } from "@/data/mock";

interface OrbitalNode {
  name: string;
  total: number;
  count: number;
  category: string;
  angle: number;
  radius: number;
  speed: number;
  size: number;
}

export default function OrbitalBehaviorMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [time, setTime] = useState(0);
  const isPaused = hoveredNode !== null || selectedNode !== null;

  const nodes: OrbitalNode[] = insights.topMerchants.map((m, i) => {
    const maxTotal = Math.max(...insights.topMerchants.map((x) => x.total));
    const intensity = m.total / maxTotal;
    return {
      name: m.name,
      total: m.total,
      count: m.count,
      category: m.category,
      angle: (i / insights.topMerchants.length) * Math.PI * 2,
      radius: 140 + i * 32,
      speed: 0.0002 + (1 - intensity) * 0.0003,
      size: 32 + intensity * 40,
    };
  });

  useAnimationFrame((t) => {
    if (!isPaused) {
      setTime(t);
    }
  });

  const activeNode = selectedNode || hoveredNode;
  const activeData = activeNode
    ? nodes.find((n) => n.name === activeNode)
    : null;

  return (
    <div ref={containerRef} className="relative w-full h-[600px] flex items-center justify-center">
      {/* Orbit rings */}
      {nodes.map((node, i) => (
        <div
          key={`ring-${i}`}
          className="absolute rounded-full border border-white/[0.03]"
          style={{
            width: node.radius * 2,
            height: node.radius * 2,
          }}
        />
      ))}

      {/* Center node */}
      <motion.div
        className="absolute z-10 flex flex-col items-center justify-center"
        animate={{
          scale: activeNode ? 0.9 : 1,
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[--color-neon-blue]/20 to-[--color-neon-purple]/20 border border-white/10 flex items-center justify-center backdrop-blur-sm">
          <span className="text-xs font-medium text-white/80 tracking-widest uppercase">
            You
          </span>
        </div>
      </motion.div>

      {/* Orbiting nodes */}
      {nodes.map((node) => {
        const currentAngle = node.angle + time * node.speed;
        const x = Math.cos(currentAngle) * node.radius;
        const y = Math.sin(currentAngle) * node.radius;
        const isActive = activeNode === node.name;

        return (
          <motion.div
            key={node.name}
            className="absolute z-20 cursor-pointer"
            style={{
              left: "50%",
              top: "50%",
            }}
            animate={{
              x: x - node.size / 2,
              y: y - node.size / 2,
              scale: isActive ? 1.3 : 1,
            }}
            transition={{
              scale: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
              x: { duration: 0 },
              y: { duration: 0 },
            }}
            onMouseEnter={() => setHoveredNode(node.name)}
            onMouseLeave={() => {
              if (selectedNode !== node.name) setHoveredNode(null);
            }}
            onClick={() =>
              setSelectedNode(selectedNode === node.name ? null : node.name)
            }
          >
            <div
              className="rounded-full flex items-center justify-center backdrop-blur-md border transition-colors duration-500"
              style={{
                width: node.size,
                height: node.size,
                background: isActive
                  ? "rgba(79, 125, 245, 0.15)"
                  : "rgba(255, 255, 255, 0.04)",
                borderColor: isActive
                  ? "rgba(79, 125, 245, 0.4)"
                  : "rgba(255, 255, 255, 0.08)",
                boxShadow: isActive
                  ? "0 0 30px rgba(79, 125, 245, 0.2)"
                  : "none",
              }}
            >
              <span
                className="text-[10px] font-medium text-white/70 text-center leading-tight px-1 truncate"
                style={{ maxWidth: node.size - 8 }}
              >
                {node.name}
              </span>
            </div>
          </motion.div>
        );
      })}

      {/* Detail panel */}
      <AnimatePresence>
        {activeData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 rounded-2xl border border-[--color-glass-border] bg-[--color-glass] backdrop-blur-xl px-8 py-5 text-center min-w-[260px]"
          >
            <p className="text-lg font-light text-white mb-1">
              {activeData.name}
            </p>
            <p className="text-3xl font-light text-white tracking-tight">
              €{activeData.total.toFixed(0)}
            </p>
            <div className="flex items-center justify-center gap-4 mt-3 text-xs text-white/40">
              <span>{activeData.count} transactions</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span>{activeData.category}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
