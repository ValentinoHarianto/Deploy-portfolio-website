"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, FileText } from "lucide-react";
import { useRef } from "react";
import { portfolioData } from "@/data/portfolioData";
import { CINEMATIC_EASE } from "@/lib/motion";
import { trackPortfolioEvent } from "@/lib/notify";

interface HeroSectionProps {
  onOpenCvPreview: () => void;
  prefersReducedMotion: boolean | null;
}

export function HeroSection({ onOpenCvPreview, prefersReducedMotion }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const portraitParallaxY = useTransform(
    heroScrollProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 34]
  );

  return (
    <section className="hero section-shell" id="home" ref={heroRef}>
      <div className="hero-ambient" aria-hidden="true" />

      <div className="hero-copy">
        <motion.div
          className="hero-meta-row"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
        >
          <span className="availability-pill">
            <span className="availability-dot" aria-hidden="true" />
            {portfolioData.availability}
          </span>
        </motion.div>

        <motion.p
          className="eyebrow"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: CINEMATIC_EASE }}
        >
          <span />
          PORTOFOLIO PRIBADI <span className="eyebrow-divider">/</span>{" "}
          {portfolioData.location.toUpperCase()}
        </motion.p>

        <h1>
          <span className="line-mask">
            <motion.span
              className="line-inner"
              initial={prefersReducedMotion ? false : { y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.72, delay: 0.1, ease: CINEMATIC_EASE }}
            >
              Cerita visual
            </motion.span>
          </span>
          <span className="line-mask">
            <motion.span
              className="line-inner line-accent"
              initial={prefersReducedMotion ? false : { y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.72, delay: 0.2, ease: CINEMATIC_EASE }}
            >
              layak terlihat.
            </motion.span>
          </span>
        </h1>

        <motion.p
          className="hero-role"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: CINEMATIC_EASE }}
        >
          {portfolioData.role}
        </motion.p>

        <motion.p
          className="hero-introduction"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36, ease: CINEMATIC_EASE }}
        >
          {portfolioData.introduction}
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.44, ease: CINEMATIC_EASE }}
        >
          <a className="button button-primary" href="#works">
            Lihat karya <ArrowDownRight size={16} className="arrow-down-icon" />
          </a>
          <button type="button" className="button button-quiet" onClick={onOpenCvPreview}>
            Lihat CV <FileText size={15} />
          </button>
          <a
            className="button button-quiet"
            href={portfolioData.cvUrl}
            download
            onClick={() => trackPortfolioEvent("cv_download", "Hero")}
          >
            Unduh PDF <Download size={15} />
          </a>
          <a className="button button-quiet" href="#contact">
            Hubungi saya <ArrowUpRight size={15} className="arrow-icon" />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.18, ease: CINEMATIC_EASE }}
      >
        <div className="hero-frame">
          <span className="viewfinder-corner corner-tl" aria-hidden="true" />
          <span className="viewfinder-corner corner-tr" aria-hidden="true" />
          <span className="viewfinder-corner corner-bl" aria-hidden="true" />
          <span className="viewfinder-corner corner-br" aria-hidden="true" />
          <div className="hero-image">
            <motion.div
              className="hero-image-parallax"
              style={{ y: portraitParallaxY }}
              initial={prefersReducedMotion ? false : { scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.95, delay: 0.18, ease: CINEMATIC_EASE }}
            >
              <Image
                className="cover-image"
                src={portfolioData.portrait}
                alt={`Foto ${portfolioData.name}`}
                fill
                priority
                sizes="(max-width: 640px) 100vw, 40vw"
              />
            </motion.div>
          </div>
        </div>
        <div className="visual-caption-bar">
          <p className="visual-note">
            KONTEN <span>·</span> FOTO <span>·</span> VIDEO
          </p>
          <span className="visual-rec">SCU · SEMARANG</span>
        </div>
      </motion.div>

      <a className="scroll-cue" href="#highlights">
        <span className="scroll-cue-line" aria-hidden="true" />
        GULIR UNTUK MENJELAJAH
      </a>
    </section>
  );
}
