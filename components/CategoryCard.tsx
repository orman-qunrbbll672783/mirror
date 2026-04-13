"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingParallaxCard from "./FloatingParallaxCard";

interface CategoryCardProps {
  category: string;
  percentage: number;
  amount: number;
  index: number;
}

export default function CategoryCard({
  category,
  percentage,
  amount,
  index,
}: CategoryCardProps) {
  const [expanded, setExpanded] = useState(false);
  const seed = (amount * 7 + percentage * 13) % 4;
  const futureValue = Math.round(amount * 12 * (28 + seed));

  return (
    <FloatingParallaxCard intensity={5}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.7,
          delay: index * 0.12,
          ease: [0.16, 1, 0.3, 1],
        }}
        onClick={() => setExpanded(!expanded)}
        className="cursor-pointer relative rounded-2xl border border-[--color-glass-border] bg-[--color-glass] backdrop-blur-xl p-6 hover:bg-[--color-glass-hover] transition-colors duration-500 overflow-hidden"
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-medium text-white/80">{category}</h4>
          <span className="text-xs text-white/30">{percentage}%</span>
        </div>

        <div className="relative h-1.5 rounded-full bg-white/[0.04] mb-4 overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              background: "linear-gradient(90deg, var(--color-neon-blue), var(--color-neon-purple))",
            }}
            initial={{ width: 0 }}
            whileInView={{ width: `${percentage}%` }}
            viewport={{ once: true }}
            transition={{
              duration: 1.2,
              delay: index * 0.12 + 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        </div>

        <p className="text-xl font-light text-white tracking-tight">
          €{amount.toFixed(0)}
          <span className="text-xs text-white/30 ml-1">/month</span>
        </p>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-5 mt-5 border-t border-white/[0.04]">
                <p className="text-xs text-white/30 mb-2">
                  This is what repetition becomes.
                </p>
                <FutureCounter target={futureValue} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </FloatingParallaxCard>
  );
}

function FutureCounter({ target }: { target: number }) {
  return (
    <motion.p
      className="text-3xl font-light tracking-tight"
      style={{ color: "#4f7df5" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <CountUp target={target} />
    </motion.p>
  );
}

function CountUp({ target }: { target: number }) {
  const [display, setDisplay] = useState(0);

  return (
    <motion.span
      onViewportEnter={() => {
        let start = 0;
        const duration = 2500;
        const startTime = performance.now();
        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          start = Math.round(eased * target);
          setDisplay(start);
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }}
    >
      €{display.toLocaleString()}
    </motion.span>
  );
}
