"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { GalleryPhoto, PortfolioProject } from "@/data/portfolioData";
import { CINEMATIC_EASE, createPhotoTransitionVariants } from "@/lib/motion";

interface ProjectModalProps {
  project: PortfolioProject | null;
  selectedPhotoIndex: number;
  photoDirection: number;
  onClose: () => void;
  onStepPhoto: (direction: number) => void;
  onSelectPhotoIndex: (index: number) => void;
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
  prefersReducedMotion: boolean | null;
}

export function ProjectModal({
  project,
  selectedPhotoIndex,
  photoDirection,
  onClose,
  onStepPhoto,
  onSelectPhotoIndex,
  onOpenLightbox,
  prefersReducedMotion,
}: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const galleryPhotos = project?.gallery ?? [];
  const selectedPhoto = galleryPhotos[selectedPhotoIndex];
  const hasGallery = galleryPhotos.length > 0 && Boolean(selectedPhoto);
  const isImageLoading = Boolean(selectedPhoto && loadedSrc !== selectedPhoto.src);
  const photoVariants = createPhotoTransitionVariants(prefersReducedMotion);

  useEffect(() => {
    if (!project) return;
    const raf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
          onClick={onClose}
        >
          <motion.section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: CINEMATIC_EASE }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="modal-close"
              aria-label="Tutup detail karya"
              onClick={onClose}
            >
              <X size={18} />
            </button>

            <div className="project-detail-layout">
              <div className="project-main-preview">
                {hasGallery && selectedPhoto ? (
                  <div className="project-stage">
                    <div className="project-main-image-wrap">
                      {galleryPhotos.length > 1 && (
                        <button
                          type="button"
                          className="stage-nav stage-nav-prev"
                          aria-label="Foto sebelumnya"
                          onClick={() => onStepPhoto(-1)}
                        >
                          <ChevronLeft size={18} />
                        </button>
                      )}
                      <button
                        className="project-main-image"
                        type="button"
                        aria-label={`Perbesar foto: ${selectedPhoto.alt}`}
                        onClick={() => onOpenLightbox(galleryPhotos, selectedPhotoIndex)}
                      >
                        {isImageLoading && <span className="image-shimmer" aria-hidden="true" />}
                        <AnimatePresence mode="wait" custom={photoDirection}>
                          <motion.span
                            key={selectedPhoto.src}
                            className="project-main-image-inner"
                            custom={photoDirection}
                            variants={photoVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.28,
                              ease: CINEMATIC_EASE,
                            }}
                          >
                            <Image
                              className={`cover-image${isImageLoading ? " is-loading" : ""}`}
                              src={selectedPhoto.src}
                              alt={selectedPhoto.alt}
                              fill
                              sizes="(max-width: 640px) 100vw, 70vw"
                              onLoad={() => setLoadedSrc(selectedPhoto.src)}
                            />
                          </motion.span>
                        </AnimatePresence>
                        <span className="preview-expand">
                          Perbesar foto <ArrowUpRight size={14} />
                        </span>
                      </button>
                      {galleryPhotos.length > 1 && (
                        <button
                          type="button"
                          className="stage-nav stage-nav-next"
                          aria-label="Foto berikutnya"
                          onClick={() => onStepPhoto(1)}
                        >
                          <ChevronRight size={18} />
                        </button>
                      )}
                    </div>
                    <div className="stage-caption-row">
                      <p className="stage-caption">{selectedPhoto.alt}</p>
                      <span className="stage-counter">
                        {String(selectedPhotoIndex + 1).padStart(2, "0")} /{" "}
                        {String(galleryPhotos.length).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="case-study-stage">
                    <div className="case-study-browser">
                      <div className="web-preview-topbar">
                        <span className="web-preview-dots">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="web-preview-url">valentino-portfolio · studi kasus UI/UX</span>
                      </div>
                      <div className="case-study-browser-body">
                        <span className="web-preview-kicker">SISTEM DESAIN &amp; ARSITEKTUR</span>
                        <h3>{project.title}</h3>
                        <p>{project.impact}</p>
                        {project.caseStudyHighlights && (
                          <div className="case-study-metrics">
                            {project.caseStudyHighlights.map((item) => (
                              <div className="case-study-metric" key={item.label}>
                                <span>{item.label}</span>
                                <strong>{item.value}</strong>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <aside className="project-gallery-sidebar" aria-label="Rincian dan galeri karya">
                <div className="gallery-sidebar-heading">
                  <span>{project.categoryLabel.toUpperCase()}</span>
                  <span>{project.period}</span>
                </div>
                <h2 id="modal-title">{project.title}</h2>
                <p className="modal-role">{project.role}</p>
                <p className="modal-summary">{project.summary}</p>

                <div className="modal-impact-box">
                  <span className="modal-impact-label">
                    <Sparkles size={12} aria-hidden="true" />
                    DAMPAK &amp; HASIL
                  </span>
                  <p>{project.impact}</p>
                </div>

                <ul className="modal-deliverables">
                  {project.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="modal-tools">
                  {project.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                {hasGallery && galleryPhotos.length > 1 ? (
                  <>
                    <div className="gallery-thumbs-header">
                      <span>GALERI FOTO</span>
                      <span>
                        {String(selectedPhotoIndex + 1).padStart(2, "0")} /{" "}
                        {String(galleryPhotos.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="gallery-sidebar-list">
                      {galleryPhotos.map((photo, index) => (
                        <button
                          className={`gallery-sidebar-photo${selectedPhotoIndex === index ? " is-selected" : ""}`}
                          key={photo.src}
                          type="button"
                          aria-label={`Tampilkan foto ${index + 1}: ${photo.alt}`}
                          aria-pressed={selectedPhotoIndex === index}
                          onClick={() => onSelectPhotoIndex(index)}
                        >
                          <span className="gallery-sidebar-photo-image">
                            <Image
                              src={photo.src}
                              alt=""
                              fill
                              sizes="(max-width: 640px) 35vw, 150px"
                            />
                          </span>
                          <span className="gallery-sidebar-photo-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </button>
                      ))}
                    </div>

                    <p className="gallery-sidebar-hint">
                      Gunakan tombol panah kiri atau kanan, atau pilih thumbnail untuk berpindah
                      foto. Pilih foto utama untuk menampilkannya dalam layar penuh.
                    </p>
                  </>
                ) : hasGallery ? (
                  <p className="gallery-sidebar-hint">
                    Pratinjau antarmuka proyek ditampilkan langsung di dalam portofolio. Pilih gambar
                    pratinjau untuk memperbesar ke layar penuh.
                  </p>
                ) : (
                  <p className="gallery-sidebar-hint">
                    Situs yang sedang Anda jelajahi ini adalah hasil langsung dari studi kasus
                    tersebut—dibangun secara modular dengan Next.js, TypeScript, dan Framer Motion.
                  </p>
                )}
              </aside>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
