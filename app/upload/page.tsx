"use client";

import { motion } from "framer-motion";
import UploadBox from "@/components/UploadBox";
import GooeyBackground from "@/components/GooeyBackground";

export default function UploadPage() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6">
      <GooeyBackground />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-3">
          THE MIRROR
        </h1>
        <p className="text-sm text-white/30 tracking-widest uppercase">
          Your financial memory system
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg"
      >
        <UploadBox />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-16 text-xs text-white/15 text-center max-w-sm"
      >
        Your data stays on your device. Nothing is sent anywhere.
      </motion.p>
    </div>
  );
}
