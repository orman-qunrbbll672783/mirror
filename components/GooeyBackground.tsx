"use client";

import { motion } from "framer-motion";

export default function GooeyBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="40" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="gooey"
            />
            <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
          </filter>
        </defs>
        <g filter="url(#gooey)" opacity="0.15">
          <motion.circle
            cx="30%"
            cy="40%"
            r="120"
            fill="#4f7df5"
            animate={{
              cx: ["30%", "50%", "35%", "30%"],
              cy: ["40%", "55%", "30%", "40%"],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            cx="60%"
            cy="50%"
            r="100"
            fill="#9b5de5"
            animate={{
              cx: ["60%", "40%", "65%", "60%"],
              cy: ["50%", "35%", "60%", "50%"],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            cx="45%"
            cy="60%"
            r="90"
            fill="#00d4ff"
            animate={{
              cx: ["45%", "55%", "40%", "45%"],
              cy: ["60%", "45%", "55%", "60%"],
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            cx="70%"
            cy="30%"
            r="80"
            fill="#4f7df5"
            animate={{
              cx: ["70%", "60%", "75%", "70%"],
              cy: ["30%", "50%", "35%", "30%"],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            cx="20%"
            cy="70%"
            r="70"
            fill="#9b5de5"
            animate={{
              cx: ["20%", "35%", "25%", "20%"],
              cy: ["70%", "60%", "75%", "70%"],
            }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          />
        </g>
      </svg>
    </div>
  );
}
