"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";

export default function SliderControl() {
  const [value, setValue] = useState(25);
  const minVal = 10;
  const maxVal = 60;

  const yearsToRetirement = 30;
  const annualReturn = 0.07;

  const calculateFuture = useCallback(
    (monthly: number) => {
      let total = 0;
      for (let i = 0; i < yearsToRetirement * 12; i++) {
        total = (total + monthly) * (1 + annualReturn / 12);
      }
      return Math.round(total);
    },
    [yearsToRetirement, annualReturn]
  );

  const futureValue = calculateFuture(value);
  const percentage = ((value - minVal) / (maxVal - minVal)) * 100;

  return (
    <div className="rounded-2xl border border-[--color-glass-border] bg-[--color-glass] backdrop-blur-xl p-8">
      <div className="text-center mb-8">
        <motion.p
          className="text-5xl font-light text-white tracking-tight mb-2"
          key={futureValue}
          initial={{ opacity: 0.6, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          €{futureValue.toLocaleString()}
        </motion.p>
        <p className="text-sm text-white/30">at retirement</p>
      </div>

      <div className="relative mb-6">
        <div className="relative h-2 rounded-full bg-white/[0.04]">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, var(--color-neon-blue), var(--color-neon-purple))",
              width: `${percentage}%`,
            }}
            layout
            transition={{ duration: 0.15, ease: "linear" }}
          />
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-2"
            style={{ borderColor: "#4f7df5", boxShadow: "0 4px 15px rgba(79, 125, 245, 0.2)", left: `calc(${percentage}% - 10px)` }}
            layout
            transition={{ duration: 0.15, ease: "linear" }}
          />
        </div>
        <input
          type="range"
          min={minVal}
          max={maxVal}
          step={1}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>

      <div className="flex items-center justify-between text-xs text-white/30">
        <span>€{minVal}/month</span>
        <motion.span
          className="text-lg font-light text-white"
          key={value}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          €{value}/month
        </motion.span>
        <span>€{maxVal}/month</span>
      </div>

      <div className="mt-6 pt-6 border-t border-white/[0.04] text-center">
        <p className="text-xs text-white/20">
          Saving just{" "}
          <span className="text-white/40">€{value}</span> per month compounds
          into freedom.
        </p>
      </div>
    </div>
  );
}
