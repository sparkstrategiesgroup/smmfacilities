/**
 * HeroBanner — SMM Facilities Command Center
 * Dark industrial aesthetic with red accent line and Teko display type
 */

import { motion } from "framer-motion";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-navy border-b border-border">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(90deg, oklch(0.45 0.20 15 / 0.15) 1px, transparent 1px),
              linear-gradient(0deg, oklch(0.45 0.20 15 / 0.15) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Red accent line top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red to-transparent" />

      <div className="relative px-4 lg:px-8 py-8 lg:py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-red" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red">
              Project Command Center
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl lg:text-6xl font-bold text-white leading-[0.9] tracking-tight mb-4">
            DIGITAL ASSET<br />
            <span className="text-red">DICTIONARY</span>
          </h1>

          {/* Description */}
          <p className="text-sm lg:text-base text-smoke-dim max-w-xl leading-relaxed mb-6">
            Complete inventory of SMM Facilities brand assets, templates, website pages, and project documentation. Everything in one place — organized by category and vertical.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 lg:gap-10">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl lg:text-3xl font-bold text-white">22</span>
              <span className="text-xs text-smoke-dim uppercase tracking-wider">Assets</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl lg:text-3xl font-bold text-white">7</span>
              <span className="text-xs text-smoke-dim uppercase tracking-wider">Categories</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl lg:text-3xl font-bold text-white">2</span>
              <span className="text-xs text-smoke-dim uppercase tracking-wider">Verticals</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
