"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { portfolioData } from "@/data/portfolioData";
import { CINEMATIC_EASE } from "@/lib/motion";
import { trackPortfolioEvent } from "@/lib/notify";

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefersReducedMotion: boolean | null;
}

export function CvPreviewModal({
  isOpen,
  onClose,
  prefersReducedMotion,
}: CvPreviewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const raf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          onClick={onClose}
        >
          <motion.section
            className="cv-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: CINEMATIC_EASE }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cv-modal-header">
              <div className="cv-modal-title-group">
                <span className="cv-modal-badge">
                  <FileText size={13} aria-hidden="true" />
                  CURRICULUM VITAE
                </span>
                <h2 id="cv-modal-title">{portfolioData.name}</h2>
              </div>
              <div className="cv-modal-actions">
                <a
                  className="contact-action"
                  href={portfolioData.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Buka tab baru <ExternalLink size={13} />
                </a>
                <a
                  className="contact-action cv-action"
                  href={portfolioData.cvUrl}
                  download
                  onClick={() => trackPortfolioEvent("cv_download", "Modal CV")}
                >
                  <Download size={14} /> Unduh PDF
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="cv-modal-close"
                  aria-label="Tutup pratinjau CV"
                  onClick={onClose}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="cv-modal-body">
              <iframe
                src={`${portfolioData.cvUrl}#view=FitH`}
                title={`Pratinjau CV ${portfolioData.name}`}
                className="cv-iframe"
              />
            </div>

            <div className="cv-modal-footer">
              <p>
                Jika pratinjau PDF tidak muncul di peramban seluler Anda, gunakan tombol{" "}
                <strong>Buka tab baru</strong> atau <strong>Unduh PDF</strong> di atas.
              </p>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
