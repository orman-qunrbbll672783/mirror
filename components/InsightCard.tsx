"use client";

import { motion } from "framer-motion";
import FloatingParallaxCard from "./FloatingParallaxCard";

interface InsightCardProps {
  emoji: string;
  label: string;
  description: string;
  total: number;
  count: number;
  index: number;
}

export default function InsightCard({
  emoji,
  label,
  description,
  total,
  count,
  index,
}: InsightCardProps) {
  return (
    <FloatingParallaxCard intensity={6}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{
          duration: 0.8,
          delay: index * 0.15,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="group relative rounded-2xl border border-[--color-glass-border] bg-[--color-glass] backdrop-blur-xl p-6 hover:bg-[--color-glass-hover] transition-colors duration-500 overflow-hidden"
      >
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            boxShadow: "inset 0 0 60px rgba(79, 125, 245, 0.06), 0 0 40px rgba(79, 125, 245, 0.04)",
          }}
        />
        <div className="relative z-10">
          <span className="text-3xl mb-4 block">{emoji}</span>
          <h3 className="text-lg font-medium text-white mb-1">{label}</h3>
          <p className="text-sm text-white/40 mb-4">{description}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-light text-white tracking-tight">
              €{total}
            </span>
            <span className="text-xs text-white/30">/month</span>
          </div>
          <p className="text-xs text-white/20 mt-2">
            {count} repeated behaviors
          </p>
        </div>
      </motion.div>
    </FloatingParallaxCard>
  );
}
