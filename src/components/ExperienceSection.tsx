"use client";

import { motion } from "framer-motion";
import { ExternalLink, Quote } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { CINEMATIC_EASE, createRevealProps } from "@/lib/motion";

interface ExperienceSectionProps {
  prefersReducedMotion: boolean | null;
}

export function ExperienceSection({ prefersReducedMotion }: ExperienceSectionProps) {
  const revealProps = createRevealProps(prefersReducedMotion);

  return (
    <section className="experience-section section-shell section-spacing" id="experience">
      <motion.div className="section-heading" {...revealProps}>
        <div>
          <p className="eyebrow">
            <span />
            03 — PENGALAMAN DAN PENDIDIKAN
          </p>
          <h2>
            Belajar sambil
            <br />
            <em>terus terlibat.</em>
          </h2>
        </div>
        <p className="section-description">
          Rekam jejak organisasi, operasional multimedia, magang teknis, dan latar belakang
          pendidikan.
        </p>
      </motion.div>

      <div className="experience-grid">
        <div className="timeline-column">
          <h3 className="column-heading">PENGALAMAN</h3>
          {portfolioData.experience.map((item, index) => (
            <motion.article
              className="timeline-item"
              key={item.organization}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: CINEMATIC_EASE,
              }}
            >
              <span className="timeline-index">{String(index + 1).padStart(2, "0")}</span>
              <div className="timeline-content">
                <p className="timeline-focus">
                  <span className="timeline-period">{item.period}</span>
                  <span className="timeline-sep" aria-hidden="true">
                    ·
                  </span>
                  <span>{item.focus}</span>
                </p>
                <h4>{item.role}</h4>
                <p className="timeline-org">{item.organization}</p>
                <ul className="timeline-bullets">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="timeline-column education-column">
          <h3 className="column-heading">PENDIDIKAN</h3>
          {portfolioData.education.map((item, index) => (
            <motion.article
              className="timeline-item"
              key={item.school}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: CINEMATIC_EASE,
              }}
            >
              <span className="timeline-index">{String(index + 1).padStart(2, "0")}</span>
              <div className="timeline-content">
                <p className="timeline-focus">
                  <span className="timeline-period">{item.period}</span>
                </p>
                <h4>{item.school}</h4>
                <p className="timeline-program">{item.program}</p>
                <p className="timeline-description">{item.note}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <motion.div className="related-accounts" aria-label="Akun Instagram terkait" {...revealProps}>
        <div className="related-accounts-heading">
          <h3 className="column-heading">KANAL TERKAIT</h3>
          <p>
            Saya terlibat dalam sekitar 60% jumlah video yang dipublikasikan pada akun-akun ini.
            Periode kontribusi tercantum di tiap akun.
          </p>
        </div>
        <div className="related-account-list">
          {portfolioData.relatedInstagramAccounts.map((account) => (
            <a
              className="related-account-link"
              key={account.handle}
              href={account.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Buka Instagram ${account.name} (${account.handle})`}
            >
              <span className="related-account-mark" aria-hidden="true">
                @
              </span>
              <span>
                <strong>{account.name}</strong>
                <small>
                  {account.handle} · {account.period}
                </small>
              </span>
              <ExternalLink size={14} className="arrow-icon" aria-hidden="true" />
            </a>
          ))}
        </div>
      </motion.div>

      {portfolioData.testimonials.length > 0 && (
        <motion.div className="testimonials-block" aria-label="Rekomendasi rekan tim" {...revealProps}>
          <h3 className="column-heading">REKOMENDASI REKAN TIM</h3>
          <div className="testimonials-grid">
            {portfolioData.testimonials.map((item) => (
              <blockquote className="testimonial-card" key={`${item.author}-${item.role}`}>
                <Quote size={18} className="testimonial-quote-icon" aria-hidden="true" />
                <p className="testimonial-text">&ldquo;{item.quote}&rdquo;</p>
                <footer className="testimonial-author">
                  <strong>{item.author}</strong>
                  <span>{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  );
}
