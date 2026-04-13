"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import FloatingParallaxCard from "./FloatingParallaxCard";

export default function UploadBox() {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);
  const router = useRouter();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      setIsUploaded(true);
      setTimeout(() => router.push("/analyze"), 1200);
    },
    [router]
  );

  const handleClick = useCallback(() => {
    setIsUploaded(true);
    setTimeout(() => router.push("/analyze"), 1200);
  }, [router]);

  return (
    <FloatingParallaxCard intensity={8} className="w-full max-w-lg mx-auto">
      <motion.div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className="relative cursor-pointer rounded-2xl border border-[--color-glass-border] bg-[--color-glass] backdrop-blur-xl p-12 text-center transition-colors"
        animate={{
          borderColor: isDragging
            ? "rgba(79, 125, 245, 0.4)"
            : "rgba(255, 255, 255, 0.08)",
          boxShadow: isDragging
            ? "0 0 60px rgba(79, 125, 245, 0.15)"
            : "0 0 0px rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <AnimatePresence mode="wait">
          {!isUploaded ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-6">
                <motion.div
                  className="w-16 h-16 mx-auto rounded-full border border-[--color-glass-border] flex items-center justify-center"
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(79, 125, 245, 0.1)",
                      "0 0 40px rgba(155, 93, 229, 0.15)",
                      "0 0 20px rgba(79, 125, 245, 0.1)",
                    ],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-white/60"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </motion.div>
              </div>
              <h2 className="text-2xl font-light tracking-tight text-white mb-3">
                Upload your bank statement
              </h2>
              <p className="text-sm text-white/40 leading-relaxed max-w-xs mx-auto">
                We&apos;ll show you your spending as a living memory.
              </p>
              <div className="mt-8 text-xs text-white/20">
                CSV, PDF, or drag & drop
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="py-4"
            >
              <motion.div
                className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4"
                style={{ background: "rgba(79, 125, 245, 0.1)", border: "1px solid rgba(79, 125, 245, 0.3)" }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-neon-blue"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </motion.div>
              <p className="text-white/60 text-sm">Entering your memory…</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </FloatingParallaxCard>
  );
}
