"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, ExternalLink, FileText } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { createRevealProps } from "@/lib/motion";
import { trackPortfolioEvent } from "@/lib/notify";

export type CopyStatus = "idle" | "email" | "phone" | "error";

interface ContactSectionProps {
  copyStatus: CopyStatus;
  onCopyContact: (type: "email" | "phone") => void;
  onOpenCvPreview: () => void;
  prefersReducedMotion: boolean | null;
}

export function ContactSection({
  copyStatus,
  onCopyContact,
  onOpenCvPreview,
  prefersReducedMotion,
}: ContactSectionProps) {
  const revealProps = createRevealProps(prefersReducedMotion);

  return (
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
          Sedang mencari kandidat magang atau kolaborator di bidang media kreatif, produksi konten,
          multimedia, atau web? Saya siap berdiskusi dan mengirimkan materi tambahan bila
          diperlukan.
        </p>
        <a
          className="contact-email"
          href={`mailto:${portfolioData.email}`}
          onClick={() => trackPortfolioEvent("contact_click", "Email")}
        >
          <span>{portfolioData.email}</span>
          <ArrowUpRight size={24} className="arrow-icon" aria-hidden="true" />
        </a>
        <div className="contact-actions">
          <button type="button" className="contact-action cv-action" onClick={onOpenCvPreview}>
            <FileText size={14} /> Lihat CV
          </button>
          <a
            className="contact-action"
            href={portfolioData.cvUrl}
            download
            onClick={() => trackPortfolioEvent("cv_download", "Kontak")}
          >
            <Download size={14} /> Unduh CV (PDF)
          </a>
          <a
            className="contact-action"
            href={`https://wa.me/${portfolioData.phoneDigits}`}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackPortfolioEvent("contact_click", "WhatsApp")}
          >
            WhatsApp <ExternalLink size={13} />
          </a>
          <button type="button" className="contact-action" onClick={() => onCopyContact("email")}>
            {copyStatus === "email" ? <Check size={14} /> : <Copy size={14} />}
            {copyStatus === "email" ? "Email tersalin" : "Salin email"}
          </button>
          <button type="button" className="contact-action" onClick={() => onCopyContact("phone")}>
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
          {portfolioData.linkedinUrl && (
            <a
              className="contact-action"
              href={portfolioData.linkedinUrl}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ExternalLink size={13} />
            </a>
          )}
          {portfolioData.githubUrl && (
            <a
              className="contact-action"
              href={portfolioData.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ExternalLink size={13} />
            </a>
          )}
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
  );
}
