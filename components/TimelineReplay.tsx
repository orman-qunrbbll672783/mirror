"use client";

import { motion } from "framer-motion";
import { transactions } from "@/data/mock";
import FloatingParallaxCard from "./FloatingParallaxCard";

export default function TimelineReplay() {
  const grouped = transactions.reduce<Record<string, typeof transactions>>(
    (acc, t) => {
      if (!acc[t.merchant]) acc[t.merchant] = [];
      acc[t.merchant].push(t);
      return acc;
    },
    {}
  );

  const sortedMerchants = Object.entries(grouped).sort(
    (a, b) => b[1].length - a[1].length
  );

  return (
    <div className="space-y-3">
      {sortedMerchants.map(([merchant, txns], groupIndex) => (
        <motion.div
          key={merchant}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{
            duration: 0.7,
            delay: groupIndex * 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <FloatingParallaxCard intensity={4}>
            <div className="rounded-xl border border-[--color-glass-border] bg-[--color-glass] backdrop-blur-xl p-5 hover:bg-[--color-glass-hover] transition-colors duration-500">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-white">{merchant}</h4>
                <div className="flex items-center gap-2">
                  {txns.length > 2 && (
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(79, 125, 245, 0.1)", color: "rgba(79, 125, 245, 0.7)", border: "1px solid rgba(79, 125, 245, 0.2)" }}
                    >
                      {txns.length}× repeated
                    </span>
                  )}
                  <span className="text-sm text-white/50">
                    €{txns.reduce((s, t) => s + t.amount, 0).toFixed(0)}
                  </span>
                </div>
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {txns.map((t, i) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: groupIndex * 0.1 + i * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-xs text-white/30 bg-white/[0.03] rounded-md px-2.5 py-1.5 border border-white/[0.04]"
                  >
                    <span className="text-white/50">€{t.amount.toFixed(0)}</span>
                    <span className="mx-1.5 text-white/10">·</span>
                    <span>{new Date(t.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </FloatingParallaxCard>
        </motion.div>
      ))}
    </div>
  );
}
