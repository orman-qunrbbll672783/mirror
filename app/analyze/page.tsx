"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import GooeyBackground from "@/components/GooeyBackground";

const phases = [
  "Scanning your behavior…",
  "Reconstructing your purchases…",
  "Detecting repetition patterns…",
  "Replaying financial memory…",
];

export default function AnalyzePage() {
  const [currentPhase, setCurrentPhase] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    phases.forEach((_, i) => {
      timers.push(
        setTimeout(() => {
          setCurrentPhase(i);
        }, i * 2000)
      );
    });

    timers.push(
      setTimeout(() => {
        router.push("/insights");
      }, phases.length * 2000 + 800)
    );

    return () => timers.forEach(clearTimeout);
  }, [router]);

  const progress = ((currentPhase + 1) / phases.length) * 100;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6">
      <GooeyBackground />

      <div className="w-full max-w-md text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentPhase}
            initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl md:text-3xl font-light text-white tracking-tight mb-12"
          >
            {phases[currentPhase]}
          </motion.p>
        </AnimatePresence>

        <div className="relative h-[2px] rounded-full bg-white/[0.04] overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, var(--color-neon-blue), var(--color-neon-purple))",
            }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 text-xs text-white/20"
        >
          Building your financial mirror…
        </motion.p>
      </div>

      {/* Ambient glow */}
      <motion.div
        className="fixed inset-0 pointer-events-none"
        animate={{
          background: [
            "radial-gradient(600px circle at 50% 50%, rgba(79, 125, 245, 0.04) 0%, transparent 70%)",
            "radial-gradient(600px circle at 50% 50%, rgba(155, 93, 229, 0.06) 0%, transparent 70%)",
            "radial-gradient(600px circle at 50% 50%, rgba(79, 125, 245, 0.04) 0%, transparent 70%)",
          ],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
