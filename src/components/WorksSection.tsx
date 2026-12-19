"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Film, Images, Layers } from "lucide-react";
import { useState } from "react";
import {
  portfolioData,
  projectCategoryFilters,
  type PortfolioProject,
  type ProjectCategory,
} from "@/data/portfolioData";
import { CINEMATIC_EASE, createRevealProps } from "@/lib/motion";

interface WorksSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
  prefersReducedMotion: boolean | null;
}

export function WorksSection({ onSelectProject, prefersReducedMotion }: WorksSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("semua");
  const revealProps = createRevealProps(prefersReducedMotion);

  const filteredProjects =
    activeCategory === "semua"
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === activeCategory);

  return (
    <section className="works-section section-shell section-spacing" id="works">
      <motion.div className="section-heading" {...revealProps}>
        <div>
          <p className="eyebrow">
            <span />
            01 — KARYA TERPILIH
          </p>
          <h2>
            Hal yang pernah
            <br />
            <em>saya kerjakan.</em>
          </h2>
        </div>
        <p className="section-description">
          Pilih karya untuk meninjau galeri, kontribusi, dampak, dan perangkat yang digunakan.
        </p>
      </motion.div>

      <div className="project-toolbar">
        <div className="project-filters" role="tablist" aria-label="Filter kategori karya">
          {projectCategoryFilters.map((filter) => {
            const isSelected = activeCategory === filter.id;
            const count =
              filter.id === "semua"
                ? portfolioData.projects.length
                : portfolioData.projects.filter((p) => p.category === filter.id).length;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`project-filter-tab${isSelected ? " is-active" : ""}`}
                onClick={() => setActiveCategory(filter.id)}
              >
                {isSelected && (
                  <motion.span
                    layoutId="active-work-filter"
                    className="project-filter-pill"
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.28,
                      ease: CINEMATIC_EASE,
                    }}
                  />
                )}
                <span className="project-filter-label">
                  {filter.label}
                  <small>{String(count).padStart(2, "0")}</small>
                </span>
              </button>
            );
          })}
        </div>
        <span className="project-count">
          {String(filteredProjects.length).padStart(2, "0")} PROYEK DITAMPILKAN
        </span>
      </div>

      <motion.div className="project-grid" layout>
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const hasGallery = project.gallery.length > 0 && Boolean(project.image);
            return (
              <motion.button
                className={`project-card${!hasGallery ? " project-card-editorial" : ""}`}
                key={project.id}
                type="button"
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: CINEMATIC_EASE,
                }}
                onClick={() => onSelectProject(project)}
                aria-label={`Buka detail ${project.title}`}
              >
                <span
                  className={`project-visual ${project.visualClass}`}
                  role="img"
                  aria-label={project.visualLabel}
                >
                  {hasGallery && project.image ? (
                    <Image
                      className="cover-image"
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  ) : (
                    <span className="web-preview-canvas" aria-hidden="true">
                      <span className="web-preview-topbar">
                        <span className="web-preview-dots">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="web-preview-url">valentino-portfolio.web</span>
                      </span>
                      <span className="web-preview-body">
                        <span className="web-preview-kicker">UI/UX · NEXT.JS 16 · FRAMER MOTION</span>
                        <span className="web-preview-headline">
                          Cerita visual <em>layak terlihat.</em>
                        </span>
                        <span className="web-preview-chips">
                          <span>Editorial System</span>
                          <span>Galeri Interaktif</span>
                          <span>Pratinjau CV</span>
                        </span>
                      </span>
                    </span>
                  )}

                  <span className="project-badge-count">
                    {project.category === "web-uiux" ? (
                      <>
                        <Layers size={12} aria-hidden="true" />
                        {hasGallery ? "Pratinjau Aplikasi" : "Studi Kasus UI/UX"}
                      </>
                    ) : (
                      <>
                        <Images size={12} aria-hidden="true" />
                        {String(project.gallery.length).padStart(2, "0")} Foto
                      </>
                    )}
                  </span>
                  <span className="visual-open" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </span>

                <span className="project-copy">
                  <span className="project-meta">
                    <span className="project-role">{project.role}</span>
                    <span className="project-period">{project.period}</span>
                  </span>
                  <span className="project-title">{project.title}</span>
                  <span className="project-summary">{project.summary}</span>
                  <span className="project-card-footer">
                    <span className="project-tools">
                      {project.tools.slice(0, 4).map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </span>
                    <span className="project-cta-text">
                      {project.category === "web-uiux"
                        ? hasGallery
                          ? "Lihat pratinjau"
                          : "Lihat rincian"
                        : "Lihat galeri"}{" "}
                      <ArrowUpRight size={14} className="arrow-icon" aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <motion.div className="video-archive-banner" {...revealProps}>
        <div className="video-archive-copy">
          <span className="video-archive-eyebrow">
            <Film size={14} aria-hidden="true" />
            VIDEO, REELS, DAN ARSIP KARYA
          </span>
          <h3>Produksi video untuk kanal organisasi</h3>
          <p>
            Saya turut mengerjakan sekitar <strong>60% dari total video</strong> yang dipublikasikan
            di tiga akun Instagram organisasi dan komunitas berikut. Arsip video dan materi kreatif
            lainnya tersedia di Google Drive.
          </p>
          <div className="video-archive-channels">
            {portfolioData.relatedInstagramAccounts.map((account) => (
              <a
                key={account.handle}
                href={account.url}
                target="_blank"
                rel="noreferrer"
                className="channel-pill"
              >
                <span>{account.handle}</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <div className="video-archive-action">
          <a
            className="button button-primary"
            href={portfolioData.driveFolderUrl}
            target="_blank"
            rel="noreferrer"
          >
            Buka arsip di Google Drive <ExternalLink size={15} />
          </a>
          <span className="video-archive-note">
            Berisi video, foto resolusi tinggi, dan materi publikasi
          </span>
        </div>
      </motion.div>
    </section>
  );
}
