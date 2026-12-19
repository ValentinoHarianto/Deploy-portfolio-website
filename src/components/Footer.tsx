import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export function Footer() {
  return (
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
  );
}
