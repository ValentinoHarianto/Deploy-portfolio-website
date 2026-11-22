"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Copy,
  Download,
  ExternalLink,
  Film,
  Images,
  Menu,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolioData";

const navigation: { label: string; href: string; sectionId?: string; external?: boolean }[] = [
  { label: "Karya", href: "#works", sectionId: "works" },
  { label: "Tentang", href: "#about", sectionId: "about" },
  { label: "Pengalaman", href: "#experience", sectionId: "experience" },
  { label: "Kontak", href: "#contact", sectionId: "contact" },
  { label: "Portofolio Utama", href: portfolioData.driveFolderUrl, external: true },
];

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Project = (typeof portfolioData.projects)[number];
type GalleryPhoto = { src: string; alt: string };
type ActiveGallery = { photos: GalleryPhoto[]; index: number };
type CopyStatus = "idle" | "email" | "phone" | "error";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeGallery, setActiveGallery] = useState<ActiveGallery | null>(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [photoDirection, setPhotoDirection] = useState(1);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const portraitParallaxY = useTransform(
    heroScrollProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 34]
  );

  const projects = portfolioData.projects;
  const selectedGalleryPhotos = selectedProject?.gallery ?? [];
  const selectedPhoto = selectedGalleryPhotos[selectedPhotoIndex];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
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
    if (!selectedProject) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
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
    if (!selectedProject) return;
    const handleProjectKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (activeGallery) setActiveGallery(null);
        else setSelectedProject(null);
        return;
      }
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      stepPhoto(event.key === "ArrowRight" ? 1 : -1);
    };
    document.addEventListener("keydown", handleProjectKeys);
    return () => document.removeEventListener("keydown", handleProjectKeys);
  }, [selectedProject, activeGallery, stepPhoto]);

  const selectPhotoIndex = (index: number) => {
    setPhotoDirection(index >= selectedPhotoIndex ? 1 : -1);
    setSelectedPhotoIndex(index);
  };

  const openProjectModal = (project: Project) => {
    setSelectedPhotoIndex(0);
    setPhotoDirection(1);
    setSelectedProject(project);
  };

  const copyContact = async (type: "email" | "phone") => {
    const value = type === "email" ? portfolioData.email : portfolioData.phone;
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(type);
      copyTimerRef.current = window.setTimeout(() => setCopyStatus("idle"), 2600);
    } catch (error) {
      console.error(`Tidak dapat menyalin ${type} ke clipboard.`, error);
      setCopyStatus("error");
      copyTimerRef.current = window.setTimeout(() => setCopyStatus("idle"), 3600);
    }
  };

  const revealProps = prefersReducedMotion
    ? { initial: false as const }
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.14 },
        transition: { duration: 0.55, ease: CINEMATIC_EASE },
      };

  const photoTransitionVariants = {
    enter: (direction: number) =>
      prefersReducedMotion
        ? { opacity: 1, x: 0 }
        : { opacity: 0, x: direction * 26, scale: 0.99 },
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (direction: number) =>
      prefersReducedMotion
        ? { opacity: 0, x: 0 }
        : { opacity: 0, x: direction * -26, scale: 0.99 },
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

      <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <a className="brand" href="#home" aria-label={`${portfolioData.name} — beranda`}>
            <span className="brand-mark">{portfolioData.monogram}</span>
            <span className="brand-name">{portfolioData.name}</span>
          </a>

          <nav className="main-nav" aria-label="Navigasi utama">
            {navigation.map((item) => {
              const isActive = item.sectionId && activeSection === item.sectionId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={isActive ? "is-active" : undefined}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                >
                  {item.label}
                  {item.external && <ExternalLink size={12} aria-hidden="true" />}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <a className="header-link" href={portfolioData.cvUrl} download>
              <Download size={13} aria-hidden="true" />
              Unduh CV
            </a>
            <a className="header-cta" href="#contact">
              Kontak <ArrowUpRight size={14} className="arrow-icon" aria-hidden="true" />
            </a>
          </div>

          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              className="mobile-nav"
              aria-label="Navigasi seluler"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={item.sectionId && activeSection === item.sectionId ? "is-active" : undefined}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  {item.external && <ExternalLink size={14} aria-hidden="true" />}
                </a>
              ))}
              <div className="mobile-nav-actions">
                <a
                  className="button button-primary"
                  href={portfolioData.cvUrl}
                  download
                  onClick={() => setIsMenuOpen(false)}
                >
                  Unduh CV <Download size={15} />
                </a>
                <a
                  className="button button-quiet"
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Hubungi saya <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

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
            <a className="button button-quiet" href={portfolioData.cvUrl} download>
              Unduh CV (PDF) <Download size={15} />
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
            Pilih karya untuk melihat galeri dan rincian kontribusi saya.
          </p>
        </motion.div>

        <div className="project-toolbar">
          <span className="project-toolbar-hint">PILIH KARYA UNTUK MELIHAT GALERI DAN PERAN</span>
          <span className="project-count">
            {String(projects.length).padStart(2, "0")} PROYEK
          </span>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.button
              className="project-card"
              key={project.id}
              type="button"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: prefersReducedMotion ? 0 : index * 0.1,
                ease: CINEMATIC_EASE,
              }}
              onClick={() => openProjectModal(project)}
              aria-label={`Buka galeri dan detail ${project.title}`}
            >
              <span
                className={`project-visual ${project.visualClass}`}
                role="img"
                aria-label={project.visualLabel}
              >
                <Image
                  className="cover-image"
                  src={project.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <span className="project-badge-count">
                  <Images size={12} aria-hidden="true" />
                  {String(project.gallery.length).padStart(2, "0")} Foto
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
                    Lihat galeri <ArrowUpRight size={14} className="arrow-icon" aria-hidden="true" />
                  </span>
                </span>
              </span>
            </motion.button>
          ))}
        </div>

        <motion.div className="video-archive-banner" {...revealProps}>
          <div className="video-archive-copy">
            <span className="video-archive-eyebrow">
              <Film size={14} aria-hidden="true" />
              VIDEO, REELS, DAN ARSIP KARYA
            </span>
            <h3>Produksi video untuk kanal organisasi</h3>
            <p>
              Saya turut mengerjakan sekitar <strong>60% dari total video</strong> yang
              dipublikasikan di tiga akun Instagram organisasi dan komunitas berikut. Arsip video
              dan materi kreatif lainnya tersedia di Google Drive.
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
              <div className="tool-list">
                {portfolioData.skillGroups.map((group, index) => (
                  <motion.div
                    className="skill-group"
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
                      <h4>{group.name}</h4>
                      <div className="skill-tags">
                        {group.items.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="experience-section section-shell section-spacing" id="experience">
        <motion.div className="section-heading" {...revealProps}>
          <div>
            <p className="eyebrow">
              <span />
              03 — PENGALAMAN &amp; PENDIDIKAN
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
                    <span className="timeline-sep" aria-hidden="true">·</span>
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

        <motion.div
          className="related-accounts"
          aria-label="Akun Instagram terkait"
          {...revealProps}
        >
          <div className="related-accounts-heading">
            <h3 className="column-heading">KANAL TERKAIT</h3>
            <p>
              Saya turut mengerjakan sekitar 60% dari total video yang dipublikasikan di akun-akun ini.
              Periode kontribusi tercantum pada setiap akun.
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
      </section>

      <section className="contact-section section-shell section-spacing" id="contact">
        <motion.div className="contact-panel" {...revealProps}>
          <div className="contact-ambient" aria-hidden="true" />
          <div className="contact-topline">
            <p className="eyebrow">
              <span />
              04 — KONTAK
            </p>
            <span className="contact-location">{portfolioData.location}</span>
          </div>
          <h2>
            Mari buat sesuatu
            <br />
            <em>yang berarti.</em>
          </h2>
          <p className="contact-intro">
            Tertarik membahas peluang magang atau kolaborasi di bidang media kreatif, produksi
            konten, multimedia, atau web? Hubungi saya melalui email atau WhatsApp.
          </p>
          <a className="contact-email" href={`mailto:${portfolioData.email}`}>
            <span>{portfolioData.email}</span>
            <ArrowUpRight size={24} className="arrow-icon" aria-hidden="true" />
          </a>
          <div className="contact-actions">
            <a className="contact-action cv-action" href={portfolioData.cvUrl} download>
              <Download size={14} /> Unduh CV (PDF)
            </a>
            <a
              className="contact-action"
              href={`https://wa.me/${portfolioData.phoneDigits}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp <ExternalLink size={13} />
            </a>
            <button type="button" className="contact-action" onClick={() => copyContact("email")}>
              {copyStatus === "email" ? <Check size={14} /> : <Copy size={14} />}
              {copyStatus === "email" ? "Email tersalin" : "Salin email"}
            </button>
            <button type="button" className="contact-action" onClick={() => copyContact("phone")}>
              {copyStatus === "phone" ? <Check size={14} /> : <Copy size={14} />}
              {copyStatus === "phone" ? "Nomor tersalin" : "Salin nomor"}
            </button>
            <a
              className="contact-action"
              href={portfolioData.instagram}
              target="_blank"
              rel="noreferrer"
            >
              {portfolioData.instagramHandle} <ExternalLink size={13} />
            </a>
            <a
              className="contact-action"
              href={portfolioData.driveFolderUrl}
              target="_blank"
              rel="noreferrer"
            >
              Folder Google Drive <ExternalLink size={13} />
            </a>
          </div>
          <div className="contact-phone">
            <span>TELEPON / WHATSAPP</span>
            <a href={`tel:${portfolioData.phoneDigits}`}>{portfolioData.phone}</a>
          </div>
        </motion.div>
      </section>

      <footer className="site-footer section-shell">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">{portfolioData.monogram}</span>
          <span className="brand-name">{portfolioData.name}</span>
        </a>
        <p>
          {portfolioData.location} <span>·</span> © 2026 {portfolioData.name}
        </p>
        <a className="back-to-top" href="#home">
          <ArrowUp size={14} className="back-to-top-icon" aria-hidden="true" /> KEMBALI KE ATAS
        </a>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
            onClick={() => setSelectedProject(null)}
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
                type="button"
                className="modal-close"
                aria-label="Tutup detail karya"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>

              <div className="project-detail-layout">
                <div className="project-main-preview">
                  {selectedPhoto && (
                    <div className="project-stage">
                      <div className="project-main-image-wrap">
                        {selectedGalleryPhotos.length > 1 && (
                          <button
                            type="button"
                            className="stage-nav stage-nav-prev"
                            aria-label="Foto sebelumnya"
                            onClick={() => stepPhoto(-1)}
                          >
                            <ChevronLeft size={18} />
                          </button>
                        )}
                        <button
                          className="project-main-image"
                          type="button"
                          aria-label={`Perbesar foto: ${selectedPhoto.alt}`}
                          onClick={() =>
                            setActiveGallery({
                              photos: selectedGalleryPhotos,
                              index: selectedPhotoIndex,
                            })
                          }
                        >
                          <AnimatePresence mode="wait" custom={photoDirection}>
                            <motion.span
                              key={selectedPhoto.src}
                              className="project-main-image-inner"
                              custom={photoDirection}
                              variants={photoTransitionVariants}
                              initial="enter"
                              animate="center"
                              exit="exit"
                              transition={{
                                duration: prefersReducedMotion ? 0 : 0.28,
                                ease: CINEMATIC_EASE,
                              }}
                            >
                              <Image
                                className="cover-image"
                                src={selectedPhoto.src}
                                alt={selectedPhoto.alt}
                                fill
                                sizes="(max-width: 640px) 100vw, 70vw"
                              />
                            </motion.span>
                          </AnimatePresence>
                          <span className="preview-expand">
                            Perbesar foto <ArrowUpRight size={14} />
                          </span>
                        </button>
                        {selectedGalleryPhotos.length > 1 && (
                          <button
                            type="button"
                            className="stage-nav stage-nav-next"
                            aria-label="Foto berikutnya"
                            onClick={() => stepPhoto(1)}
                          >
                            <ChevronRight size={18} />
                          </button>
                        )}
                      </div>
                      <div className="stage-caption-row">
                        <p className="stage-caption">{selectedPhoto.alt}</p>
                        <span className="stage-counter">
                          {String(selectedPhotoIndex + 1).padStart(2, "0")} /{" "}
                          {String(selectedGalleryPhotos.length).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <aside className="project-gallery-sidebar" aria-label="Galeri karya">
                  <div className="gallery-sidebar-heading">
                    <span>PERIODE</span>
                    <span>{selectedProject.period}</span>
                  </div>
                  <h2 id="modal-title">{selectedProject.title}</h2>
                  <p className="modal-role">{selectedProject.role}</p>
                  <p className="modal-summary">{selectedProject.summary}</p>

                  <ul className="modal-deliverables">
                    {selectedProject.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="modal-tools">
                    {selectedProject.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>

                  <div className="gallery-thumbs-header">
                    <span>GALERI FOTO</span>
                    <span>
                      {String(selectedPhotoIndex + 1).padStart(2, "0")} /{" "}
                      {String(selectedGalleryPhotos.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="gallery-sidebar-list">
                    {selectedGalleryPhotos.map((photo, index) => (
                      <button
                        className={`gallery-sidebar-photo${selectedPhotoIndex === index ? " is-selected" : ""}`}
                        key={photo.src}
                        type="button"
                        aria-label={`Tampilkan foto ${index + 1}: ${photo.alt}`}
                        aria-pressed={selectedPhotoIndex === index}
                        onClick={() => selectPhotoIndex(index)}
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
                    Gunakan tombol panah kiri atau kanan, atau pilih thumbnail untuk berpindah foto.
                    Pilih foto utama untuk menampilkannya dalam layar penuh.
                  </p>
                </aside>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeGallery && activeGallery.photos[activeGallery.index] && (
          <motion.div
            className="photo-viewer-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => setActiveGallery(null)}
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
                type="button"
                className="photo-viewer-close"
                aria-label="Tutup foto"
                onClick={() => setActiveGallery(null)}
              >
                <X size={20} />
              </button>

              {activeGallery.photos.length > 1 && (
                <button
                  type="button"
                  className="photo-viewer-nav"
                  aria-label="Foto sebelumnya"
                  onClick={() => stepPhoto(-1)}
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              <div className="photo-viewer-image">
                <AnimatePresence mode="wait" custom={photoDirection}>
                  <motion.div
                    key={activeGallery.photos[activeGallery.index].src}
                    className="photo-viewer-slide"
                    custom={photoDirection}
                    variants={photoTransitionVariants}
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
                      if (info.offset.x < -55) stepPhoto(1);
                      else if (info.offset.x > 55) stepPhoto(-1);
                    }}
                  >
                    <Image
                      src={activeGallery.photos[activeGallery.index].src}
                      alt={activeGallery.photos[activeGallery.index].alt}
                      fill
                      sizes="100vw"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {activeGallery.photos.length > 1 && (
                <button
                  type="button"
                  className="photo-viewer-nav"
                  aria-label="Foto berikutnya"
                  onClick={() => stepPhoto(1)}
                >
                  <ChevronRight size={22} />
                </button>
              )}

              <div className="photo-viewer-meta" aria-live="polite">
                <p className="photo-viewer-caption">
                  {activeGallery.photos[activeGallery.index].alt}
                </p>
                <p className="photo-viewer-count">
                  {String(activeGallery.index + 1).padStart(2, "0")} /{" "}
                  {String(activeGallery.photos.length).padStart(2, "0")}
                </p>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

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
