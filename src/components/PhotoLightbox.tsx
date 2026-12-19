"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { GalleryPhoto } from "@/data/portfolioData";
import { CINEMATIC_EASE, createPhotoTransitionVariants } from "@/lib/motion";

export interface ActiveGallery {
  photos: GalleryPhoto[];
  index: number;
}

interface PhotoLightboxProps {
  activeGallery: ActiveGallery | null;
  photoDirection: number;
  onClose: () => void;
  onStepPhoto: (direction: number) => void;
  prefersReducedMotion: boolean | null;
}

export function PhotoLightbox({
  activeGallery,
  photoDirection,
  onClose,
  onStepPhoto,
  prefersReducedMotion,
}: PhotoLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const currentPhoto = activeGallery?.photos[activeGallery.index];
  const isImageLoading = Boolean(currentPhoto && loadedSrc !== currentPhoto.src);
  const photoVariants = createPhotoTransitionVariants(prefersReducedMotion);

  useEffect(() => {
    if (!activeGallery) return;
    const raf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeGallery]);

  return (
    <AnimatePresence>
      {activeGallery && currentPhoto && (
        <motion.div
          className="photo-viewer-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={onClose}
        >
          <motion.section
            className="photo-viewer-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Penampil foto karya"
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.97 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: CINEMATIC_EASE }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="photo-viewer-close"
              aria-label="Tutup foto"
              onClick={onClose}
            >
              <X size={20} />
            </button>

            {activeGallery.photos.length > 1 && (
              <button
                type="button"
                className="photo-viewer-nav"
                aria-label="Foto sebelumnya"
                onClick={() => onStepPhoto(-1)}
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <div className="photo-viewer-image">
              {isImageLoading && <span className="image-shimmer" aria-hidden="true" />}
              <AnimatePresence mode="wait" custom={photoDirection}>
                <motion.div
                  key={currentPhoto.src}
                  className="photo-viewer-slide"
                  custom={photoDirection}
                  variants={photoVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.24,
                    ease: CINEMATIC_EASE,
                  }}
                  drag={activeGallery.photos.length > 1 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -55) onStepPhoto(1);
                    else if (info.offset.x > 55) onStepPhoto(-1);
                  }}
                >
                  <Image
                    className={isImageLoading ? "is-loading" : undefined}
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    fill
                    sizes="100vw"
                    onLoad={() => setLoadedSrc(currentPhoto.src)}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {activeGallery.photos.length > 1 && (
              <button
                type="button"
                className="photo-viewer-nav"
                aria-label="Foto berikutnya"
                onClick={() => onStepPhoto(1)}
              >
                <ChevronRight size={22} />
              </button>
            )}

            <div className="photo-viewer-meta" aria-live="polite">
              <p className="photo-viewer-caption">{currentPhoto.alt}</p>
              <p className="photo-viewer-count">
                {String(activeGallery.index + 1).padStart(2, "0")} /{" "}
                {String(activeGallery.photos.length).padStart(2, "0")}
              </p>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
