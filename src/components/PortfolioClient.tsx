"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Check, CircleAlert } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { portfolioData, type GalleryPhoto, type PortfolioProject } from "@/data/portfolioData";
import { CINEMATIC_EASE } from "@/lib/motion";
import { trackPortfolioEvent } from "@/lib/notify";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection, type CopyStatus } from "@/components/ContactSection";
import { CvPreviewModal } from "@/components/CvPreviewModal";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HighlightsStrip } from "@/components/HighlightsStrip";
import { Navbar } from "@/components/Navbar";
import { PhotoLightbox, type ActiveGallery } from "@/components/PhotoLightbox";
import { ProjectModal } from "@/components/ProjectModal";
import { WorksSection } from "@/components/WorksSection";

export function PortfolioClient() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [activeGallery, setActiveGallery] = useState<ActiveGallery | null>(null);
  const [isCvPreviewOpen, setIsCvPreviewOpen] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [photoDirection, setPhotoDirection] = useState(1);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const copyTimerRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const isAnyModalOpen = Boolean(selectedProject || activeGallery || isCvPreviewOpen);

  useEffect(() => {
    const visitTimer = window.setTimeout(() => {
      trackPortfolioEvent("visit");
    }, 1500);
    return () => window.clearTimeout(visitTimer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);
      if (y < 240) {
        setActiveSection("");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["works", "about", "experience", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) {
          setActiveSection("");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isAnyModalOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isAnyModalOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const restoreFocus = useCallback(() => {
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === "function") {
      window.requestAnimationFrame(() => trigger.focus());
    }
    lastTriggerRef.current = null;
  }, []);

  const handleOpenProject = useCallback((project: PortfolioProject) => {
    if (document.activeElement instanceof HTMLElement) {
      lastTriggerRef.current = document.activeElement;
    }
    trackPortfolioEvent("project_open", project.title);
    setSelectedPhotoIndex(0);
    setPhotoDirection(1);
    setSelectedProject(project);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    restoreFocus();
  }, [restoreFocus]);

  const handleOpenCvPreview = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      lastTriggerRef.current = document.activeElement;
    }
    trackPortfolioEvent("cv_preview");
    setIsCvPreviewOpen(true);
  }, []);

  const handleCloseCvPreview = useCallback(() => {
    setIsCvPreviewOpen(false);
    restoreFocus();
  }, [restoreFocus]);

  const handleOpenLightbox = useCallback((photos: GalleryPhoto[], index: number) => {
    setActiveGallery({ photos, index });
  }, []);

  const stepPhoto = useCallback(
    (direction: number) => {
      if (activeGallery) {
        const count = activeGallery.photos.length;
        const index = (activeGallery.index + direction + count) % count;
        setPhotoDirection(direction);
        setActiveGallery({ ...activeGallery, index });
        setSelectedPhotoIndex(index);
        return;
      }
      if (selectedProject && selectedProject.gallery.length > 1) {
        const count = selectedProject.gallery.length;
        setPhotoDirection(direction);
        setSelectedPhotoIndex((prev) => (prev + direction + count) % count);
      }
    },
    [activeGallery, selectedProject]
  );

  useEffect(() => {
    if (!isAnyModalOpen) return;
    const handleKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (activeGallery) {
          setActiveGallery(null);
        } else if (isCvPreviewOpen) {
          handleCloseCvPreview();
        } else if (selectedProject) {
          handleCloseProject();
        }
        return;
      }

      if (!selectedProject && !activeGallery) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      stepPhoto(event.key === "ArrowRight" ? 1 : -1);
    };

    document.addEventListener("keydown", handleKeys);
    return () => document.removeEventListener("keydown", handleKeys);
  }, [
    isAnyModalOpen,
    activeGallery,
    isCvPreviewOpen,
    selectedProject,
    handleCloseCvPreview,
    handleCloseProject,
    stepPhoto,
  ]);

  const selectPhotoIndex = (index: number) => {
    setPhotoDirection(index >= selectedPhotoIndex ? 1 : -1);
    setSelectedPhotoIndex(index);
  };

  const copyContact = async (type: "email" | "phone") => {
    const value = type === "email" ? portfolioData.email : portfolioData.phone;
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    try {
      await navigator.clipboard.writeText(value);
      trackPortfolioEvent("contact_click", type === "email" ? "Salin Email" : "Salin Nomor");
      setCopyStatus(type);
      copyTimerRef.current = window.setTimeout(() => setCopyStatus("idle"), 2600);
    } catch (error) {
      console.error(`Tidak dapat menyalin ${type} ke clipboard.`, error);
      setCopyStatus("error");
      copyTimerRef.current = window.setTimeout(() => setCopyStatus("idle"), 3600);
    }
  };

  return (
    <main className="portfolio-main">
      <div className="grain-overlay" aria-hidden="true" />
      {!prefersReducedMotion && (
        <motion.div
          className="scroll-progress"
          style={{ scaleX: smoothProgress }}
          aria-hidden="true"
        />
      )}

      <Navbar
        isScrolled={isScrolled}
        activeSection={activeSection}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((open) => !open)}
        onCloseMenu={() => setIsMenuOpen(false)}
        onOpenCvPreview={handleOpenCvPreview}
        prefersReducedMotion={prefersReducedMotion}
      />

      <HeroSection
        onOpenCvPreview={handleOpenCvPreview}
        prefersReducedMotion={prefersReducedMotion}
      />

      <HighlightsStrip prefersReducedMotion={prefersReducedMotion} />

      <WorksSection
        onSelectProject={handleOpenProject}
        prefersReducedMotion={prefersReducedMotion}
      />

      <AboutSection prefersReducedMotion={prefersReducedMotion} />

      <ExperienceSection prefersReducedMotion={prefersReducedMotion} />

      <ContactSection
        copyStatus={copyStatus}
        onCopyContact={copyContact}
        onOpenCvPreview={handleOpenCvPreview}
        prefersReducedMotion={prefersReducedMotion}
      />

      <Footer />

      <ProjectModal
        project={selectedProject}
        selectedPhotoIndex={selectedPhotoIndex}
        photoDirection={photoDirection}
        onClose={handleCloseProject}
        onStepPhoto={stepPhoto}
        onSelectPhotoIndex={selectPhotoIndex}
        onOpenLightbox={handleOpenLightbox}
        prefersReducedMotion={prefersReducedMotion}
      />

      <PhotoLightbox
        activeGallery={activeGallery}
        photoDirection={photoDirection}
        onClose={() => setActiveGallery(null)}
        onStepPhoto={stepPhoto}
        prefersReducedMotion={prefersReducedMotion}
      />

      <CvPreviewModal
        isOpen={isCvPreviewOpen}
        onClose={handleCloseCvPreview}
        prefersReducedMotion={prefersReducedMotion}
      />

      <AnimatePresence>
        {copyStatus !== "idle" && (
          <motion.div
            className={`toast${copyStatus === "error" ? " toast-error" : ""}`}
            role="status"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
          >
            {copyStatus === "error" ? <CircleAlert size={16} /> : <Check size={16} />}
            {copyStatus === "error"
              ? "Tidak dapat menyalin. Coba pilih dan salin teks secara manual."
              : `${copyStatus === "email" ? "Email" : "Nomor telepon"} berhasil disalin.`}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
