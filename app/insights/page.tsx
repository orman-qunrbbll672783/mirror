"use client";

import { motion } from "framer-motion";
import GooeyBackground from "@/components/GooeyBackground";
import OrbitalBehaviorMap from "@/components/OrbitalBehaviorMap";
import InsightCard from "@/components/InsightCard";
import CategoryCard from "@/components/CategoryCard";
import TimelineReplay from "@/components/TimelineReplay";
import MicroRegretCarousel from "@/components/MicroRegretCarousel";
import SliderControl from "@/components/SliderControl";
import FloatingParallaxCard from "@/components/FloatingParallaxCard";
import { insights, transactions } from "@/data/mock";

function SectionHeading({
  title,
  subtitle,
  delay = 0,
}: {
  title: string;
  subtitle?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className="text-center mb-16"
    >
      <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm text-white/30 max-w-md mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

function FloatingTransaction({
  merchant,
  amount,
  date,
  index,
}: {
  merchant: string;
  amount: number;
  date: string;
  index: number;
}) {
  const layer = index % 3;
  const depthScale = [1, 0.9, 0.8][layer];
  const depthOpacity = [0.8, 0.5, 0.3][layer];

  return (
    <FloatingParallaxCard intensity={4 + layer * 3}>
      <motion.div
        initial={{ opacity: 0, y: 40 + layer * 10 }}
        whileInView={{ opacity: depthOpacity, y: 0 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{
          duration: 0.8,
          delay: index * 0.06,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ transform: `scale(${depthScale})` }}
        className="rounded-xl border border-[--color-glass-border] bg-[--color-glass] backdrop-blur-md px-5 py-3.5 flex items-center justify-between gap-6"
      >
        <div>
          <p className="text-sm text-white/70 font-medium">{merchant}</p>
          <p className="text-xs text-white/25 mt-0.5">
            {new Date(date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
            })}
          </p>
        </div>
        <p className="text-lg font-light text-white/60 tracking-tight">
          €{amount.toFixed(2)}
        </p>
      </motion.div>
    </FloatingParallaxCard>
  );
}

export default function InsightsPage() {
  return (
    <div className="relative min-h-screen">
      <GooeyBackground />

      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs text-white/20 tracking-[0.3em] uppercase mb-8"
        >
          Your Financial Mirror
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-6xl font-light text-white tracking-tight mb-4 max-w-2xl leading-[1.1]"
        >
          This is your spending,
          <br />
          <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
            replayed as behavior.
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-sm text-white/30 max-w-sm leading-relaxed"
        >
          {insights.totalTransactions} transactions.{" "}
          {insights.repeatedMerchants} repeated merchants. Every pattern
          visible.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-white/20"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 1 — Orbital Behavior Map */}
      <section className="py-32 px-6">
        <SectionHeading
          title="Your Spending Universe"
          subtitle="You are at the center. Everything you spend on orbits around you — pull, gravity, repetition."
        />
        <div className="max-w-4xl mx-auto">
          <OrbitalBehaviorMap />
        </div>
      </section>

      {/* SECTION 2 — Floating Parallax Replay */}
      <section className="py-32 px-6">
        <SectionHeading
          title="Memories in Motion"
          subtitle="Every transaction is a moment you lived. Watch them float."
        />
        <div className="max-w-2xl mx-auto space-y-4">
          {transactions.slice(0, 15).map((t, i) => (
            <FloatingTransaction
              key={t.id}
              merchant={t.merchant}
              amount={t.amount}
              date={t.date}
              index={i}
            />
          ))}
        </div>
      </section>

      {/* SECTION 4 — Behavior Insight Cards */}
      <section className="py-32 px-6">
        <SectionHeading
          title="Behavioral Clusters"
          subtitle="Your spending isn't random. It forms zones — comfort, impulse, silence."
        />
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {insights.clusters.map((cluster, i) => (
            <InsightCard
              key={cluster.label}
              emoji={cluster.emoji}
              label={cluster.label}
              description={cluster.description}
              total={cluster.total}
              count={cluster.count}
              index={i}
            />
          ))}
        </div>
      </section>

      {/* SECTION 5 — Memory Replay Timeline */}
      <section className="py-32 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-16"
          >
            <p className="text-2xl md:text-3xl font-light text-white tracking-tight mb-2">
              This is not random.
            </p>
            <p className="text-2xl md:text-3xl font-light bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              This is your system.
            </p>
          </motion.div>
          <TimelineReplay />
        </div>
      </section>

      {/* SECTION 6 — Future Impact (Category Distribution) */}
      <section className="py-32 px-6">
        <SectionHeading
          title="Where It All Goes"
          subtitle="Click any category to see what repetition becomes over a lifetime."
        />
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {insights.distribution.map((d, i) => (
            <CategoryCard
              key={d.category}
              category={d.category}
              percentage={d.percentage}
              amount={d.amount}
              index={i}
            />
          ))}
        </div>
      </section>

      {/* SECTION 7 — Micro-Regret Carousel */}
      <section className="py-32">
        <div className="px-6">
          <SectionHeading
            title="Small Decisions, Large Futures"
            subtitle="Every small purchase carries a hidden future value you never see."
          />
        </div>
        <MicroRegretCarousel />
      </section>

      {/* SECTION 8 — Control Moment (Slider) */}
      <section className="py-32 px-6">
        <SectionHeading
          title="Take Control"
          subtitle="How much would you redirect? Slide to see your future transform."
        />
        <div className="max-w-lg mx-auto">
          <SliderControl />
        </div>
      </section>

      {/* Final Moment */}
      <section className="py-32 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-3xl md:text-5xl font-light text-white tracking-tight mb-4 max-w-xl mx-auto leading-[1.15]">
            You just watched your
            <br />
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              financial behavior
            </span>
            <br />
            replay itself.
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-sm text-white/25 mt-8"
          >
            Now you see the system.
          </motion.p>
        </motion.div>
      </section>

      {/* Bottom spacing */}
      <div className="h-32" />
    </div>
  );
}
