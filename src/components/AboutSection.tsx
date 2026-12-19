"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import { CINEMATIC_EASE, createRevealProps } from "@/lib/motion";

interface AboutSectionProps {
  prefersReducedMotion: boolean | null;
}

export function AboutSection({ prefersReducedMotion }: AboutSectionProps) {
  const [selectedLensId, setSelectedLensId] = useState<string>("all");
  const revealProps = createRevealProps(prefersReducedMotion);

  const activeLens =
    portfolioData.roleLenses.find((lens) => lens.id === selectedLensId) ??
    portfolioData.roleLenses[0];

  return (
    <section className="about-section section-spacing" id="about">
      <div className="section-shell">
        <motion.div className="section-heading" {...revealProps}>
          <div>
            <p className="eyebrow">
              <span />
              02 — TENTANG SAYA
            </p>
            <h2>
              Visual yang peka.
              <br />
              <em>Pikiran yang terstruktur.</em>
            </h2>
          </div>
          <p className="section-description">{portfolioData.location}</p>
        </motion.div>

        <div className="about-grid">
          <motion.div className="about-copy" {...revealProps}>
            <p className="about-lead">{portfolioData.biography}</p>
            <div className="about-note">
              <span className="about-note-number">01</span>
              <div>
                <h3 className="about-note-title">Fokus Peran</h3>
                <p>
                  Terbuka untuk kesempatan magang, kerja paruh waktu, dan kolaborasi di bidang{" "}
                  <strong>
                    media sosial, pembuatan konten, fotografi, videografi, multimedia, UI/UX, dan
                    pengembangan web.
                  </strong>
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div className="tools-card" {...revealProps}>
            <div className="tools-card-heading">
              <span>KEAHLIAN DAN KOMPETENSI</span>
              <span>01 — 04</span>
            </div>

            <div className="role-matcher" aria-label="Sorot keahlian sesuai kebutuhan peran">
              <span className="role-matcher-label">SESUAIKAN DENGAN PERAN:</span>
              <div className="role-matcher-pills" role="tablist">
                {portfolioData.roleLenses.map((lens) => {
                  const isActive = lens.id === selectedLensId;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`role-matcher-pill${isActive ? " is-active" : ""}`}
                      onClick={() => setSelectedLensId(lens.id)}
                    >
                      {lens.label}
                    </button>
                  );
                })}
              </div>
              <p className="role-matcher-desc">{activeLens.description}</p>
            </div>

            <div className="tool-list">
              {portfolioData.skillGroups.map((group, index) => {
                const isMatched = activeLens.matchedGroups.includes(group.name);
                const isFiltered = selectedLensId !== "all";
                return (
                  <motion.div
                    className={`skill-group${isFiltered && isMatched ? " is-highlighted" : ""}${isFiltered && !isMatched ? " is-dimmed" : ""}`}
                    key={group.name}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : index * 0.06,
                      ease: CINEMATIC_EASE,
                    }}
                  >
                    <span className="tool-number">{String(index + 1).padStart(2, "0")}</span>
                    <div className="skill-group-content">
                      <div className="skill-group-header">
                        <h4>{group.name}</h4>
                        {isFiltered && isMatched && (
                          <span className="skill-match-badge">Relevan</span>
                        )}
                      </div>
                      <div className="skill-tags">
                        {group.items.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
