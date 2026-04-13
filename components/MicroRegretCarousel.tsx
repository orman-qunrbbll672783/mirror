"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import FloatingParallaxCard from "./FloatingParallaxCard";

interface RegretItem {
  amount: number;
  label: string;
  futureValue: number;
}

const regrets: RegretItem[] = [
  { amount: 18, label: "Uber Eats order", futureValue: 620 },
  { amount: 12, label: "ride across town", futureValue: 410 },
  { amount: 6, label: "morning latte", futureValue: 205 },
  { amount: 35, label: "impulse Amazon buy", futureValue: 1200 },
  { amount: 9.99, label: "streaming you forgot", futureValue: 340 },
  { amount: 52, label: "fast fashion haul", futureValue: 1780 },
  { amount: 15, label: "late-night snack", futureValue: 515 },
];

export default function MicroRegretCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {regrets.map((item, i) => (
          <motion.div
            key={i}
            className="snap-center shrink-0 first:ml-4 last:mr-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <FloatingParallaxCard intensity={5}>
              <div className="w-[280px] rounded-2xl border border-[--color-glass-border] bg-[--color-glass] backdrop-blur-xl p-6 hover:bg-[--color-glass-hover] transition-colors duration-500">
                <p className="text-xs text-white/30 mb-4 uppercase tracking-wider">
                  Micro-regret
                </p>
                <p className="text-white/60 text-sm mb-6 leading-relaxed">
                  This{" "}
                  <span className="text-white font-medium">
                    €{item.amount}
                  </span>{" "}
                  {item.label}
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-white/20">→</span>
                  <span className="text-2xl font-light tracking-tight" style={{ color: "#9b5de5" }}>
                    €{item.futureValue}
                  </span>
                  <span className="text-xs text-white/20">future value</span>
                </div>
              </div>
            </FloatingParallaxCard>
          </motion.div>
        ))}
      </div>

      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-4 w-12 bg-gradient-to-r from-[--color-background] to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-[--color-background] to-transparent pointer-events-none z-10" />
    </div>
  );
}
