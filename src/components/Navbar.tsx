"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, ExternalLink, FileText, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { CINEMATIC_EASE } from "@/lib/motion";
import { trackPortfolioEvent } from "@/lib/notify";

const navigation: { label: string; href: string; sectionId?: string; external?: boolean }[] = [
  { label: "Karya", href: "#works", sectionId: "works" },
  { label: "Tentang", href: "#about", sectionId: "about" },
  { label: "Pengalaman", href: "#experience", sectionId: "experience" },
  { label: "Kontak", href: "#contact", sectionId: "contact" },
  { label: "Portofolio Utama", href: portfolioData.driveFolderUrl, external: true },
];

interface NavbarProps {
  isScrolled: boolean;
  activeSection: string;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onOpenCvPreview: () => void;
  prefersReducedMotion: boolean | null;
}

export function Navbar({
  isScrolled,
  activeSection,
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
  onOpenCvPreview,
  prefersReducedMotion,
}: NavbarProps) {
  return (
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
          <button
            type="button"
            className="header-link header-link-btn"
            onClick={onOpenCvPreview}
          >
            <FileText size={13} aria-hidden="true" />
            Lihat CV
          </button>
          <a className="header-cta" href="#contact">
            Kontak <ArrowUpRight size={14} className="arrow-icon" aria-hidden="true" />
          </a>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isMenuOpen}
          onClick={onToggleMenu}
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
                onClick={onCloseMenu}
              >
                <span>{item.label}</span>
                {item.external && <ExternalLink size={14} aria-hidden="true" />}
              </a>
            ))}
            <div className="mobile-nav-actions">
              <button
                type="button"
                className="button button-primary"
                onClick={() => {
                  onCloseMenu();
                  onOpenCvPreview();
                }}
              >
                Lihat CV <FileText size={15} />
              </button>
              <a
                className="button button-quiet"
                href={portfolioData.cvUrl}
                download
                onClick={() => {
                  trackPortfolioEvent("cv_download", "Menu Seluler");
                  onCloseMenu();
                }}
              >
                Unduh CV <Download size={15} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
