"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { CINEMATIC_EASE } from "@/lib/motion";

interface HighlightsStripProps {
  prefersReducedMotion: boolean | null;
}

export function HighlightsStrip({ prefersReducedMotion }: HighlightsStripProps) {
  return (
    <section className="highlights-strip section-shell" id="highlights" aria-label="Ringkasan profil">
      <div className="highlights-grid">
        {portfolioData.highlights.map((item, index) => (
          <motion.div
            className="highlight-card"
            key={item.label}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.5,
              delay: prefersReducedMotion ? 0 : index * 0.08,
              ease: CINEMATIC_EASE,
            }}
          >
            <span className="highlight-value">{item.value}</span>
            <h2 className="highlight-label">{item.label}</h2>
            <p className="highlight-detail">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
