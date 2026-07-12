"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Zap } from "lucide-react";
import { Magnetic } from "@/components/ui/motion";

// 3D scene is client-only and code-split — keeps first paint fast.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.21, 0.6, 0.35, 1] as const },
  },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* 3D energy grid backdrop */}
      <div className="absolute inset-0">
        <HeroScene />
        {/* vignette so text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#05070D_95%)]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 lg:px-10"
      >
        <motion.span
          variants={item}
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide text-muted"
        >
          <Zap size={14} className="text-amber" />
          Electrical Engineering · Industrial Automation · Smart Energy
        </motion.span>

        <motion.h1
          variants={item}
          className="mt-8 max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl"
        >
          Powering Industry.
          <br />
          <span className="text-gradient">Automating the Future.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
        >
          Professional electrical engineering, industrial automation, smart
          energy solutions and advanced control systems — delivered to
          international standards.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
          <Magnetic>
            <Link href="/contact" className="btn-primary">
              Get Free Quote <ArrowRight size={16} />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/services" className="btn-ghost">
              Explore Services
            </Link>
          </Magnetic>
        </motion.div>

        {/* quick trust strip */}
        <motion.div
          variants={item}
          className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-4 text-sm text-muted"
        >
          {["ISO 9001 Certified", "IEC Compliant", "24/7 Emergency Service"].map(
            (t) => (
              <span key={t} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-volt" />
                {t}
              </span>
            )
          )}
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted"
        aria-hidden
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </motion.div>
    </section>
  );
}
