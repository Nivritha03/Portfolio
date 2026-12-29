"use client";

import { motion } from "framer-motion";
import { ArrowUp, Mail, Heart, Shield, Terminal, Sparkles, Code2, ExternalLink } from "lucide-react";
import { usePortfolioTheme } from "@/context/ThemeContext";
import { openEmailDraft } from "@/utils/email";
import { PATENT } from "@/constants/patent";

export function Footer() {
  const { accentHex } = usePortfolioTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Overview", href: "#hero" },
    { name: "Technical Arsenal", href: "#skills" },
    { name: "Selected Works", href: "#projects" },
    { name: "Project Playground", href: "#playground" },
    { name: "Interactive Journey", href: "#journey" },
    { name: "Patents & Research", href: "#patents" },
    { name: "Achievements", href: "#achievements" },
    { name: "Experience", href: "#experience" },
    { name: "GitHub Activity", href: "#github-activity" },
    { name: "Live Dashboard", href: "#live-dashboard" },
    { name: "AI Terminal", href: "#terminal" },
    { name: "Resume", href: "#resume" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-[#050608] border-t border-white/10 text-white overflow-hidden pt-20 pb-12">
      {/* Background Ambience Glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full blur-[160px] pointer-events-none opacity-20"
        style={{ backgroundColor: accentHex }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Top Call to Action Banner */}
        <div className="p-8 md:p-12 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-xl mb-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative overflow-hidden">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[var(--accent-primary,#FFD700)] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>COLLABORATE & ARCHITECT</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold font-space text-white leading-tight">
              Have an ambitious AI or systems idea in mind?
            </h3>
            <p className="text-gray-400 text-sm font-mono mt-2 leading-relaxed">
              Open to technical engineering opportunities, AI research collaborations, and scalable product architecture.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            <a
              href="mailto:nivritha.pola@gmail.com"
              onClick={(e) => {
                e.preventDefault();
                openEmailDraft();
              }}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold font-space text-black text-sm transition-all hover:scale-105 active:scale-95 shadow-lg cursor-pointer"
              style={{ backgroundColor: accentHex }}
              data-cursor="Email"
            >
              <Mail className="w-4 h-4" />
              <span>nivritha.pola@gmail.com</span>
            </a>
            <button
              onClick={scrollToTop}
              className="p-3.5 rounded-full border border-white/15 bg-white/5 text-gray-300 hover:text-white hover:border-white/40 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              title="Return to Top"
              data-cursor="Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4-Column Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          
          {/* Brand & Identity Column (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-full p-[1px] flex items-center justify-center shadow-md"
                style={{ backgroundColor: accentHex }}
              >
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center font-space font-bold text-sm" style={{ color: accentHex }}>
                  N
                </div>
              </div>
              <span className="font-space font-bold text-xl tracking-tight text-white">
                Nivritha Polaboina
              </span>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              AI Systems Engineer & Full Stack Developer. Inventor of the patented AI Virtual Professor, building high-throughput systems, generative pipelines, and modern web architectures.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/Nivritha03"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all"
                title="GitHub @Nivritha03"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/nivritha-pola-b8b4b52a0"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all"
                title="LinkedIn Profile"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="mailto:nivritha.pola@gmail.com"
                onClick={(e) => {
                  e.preventDefault();
                  openEmailDraft();
                }}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all cursor-pointer"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Column (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 font-bold mb-4">
              Navigation
            </h4>
            <div className="grid grid-cols-1 gap-2 text-xs font-mono">
              {navLinks.slice(0, 6).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 w-fit"
                >
                  <span className="text-[var(--accent-primary,#FFD700)]">›</span>
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Features & Sections Column (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 font-bold mb-4">
              Explore
            </h4>
            <div className="grid grid-cols-1 gap-2 text-xs font-mono">
              {navLinks.slice(6).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 w-fit"
                >
                  <span className="text-[var(--accent-primary,#FFD700)]">›</span>
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Status & Clearance Column (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 font-bold mb-4">
              System Info
            </h4>
            <div className="space-y-2.5 text-xs font-mono">
              <div>
                <span className="text-gray-500 block text-[10px]">CURRENT STATUS</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Available for Hire
                </span>
              </div>
              <div>
                <span className="text-gray-500 block text-[10px]">EDUCATION</span>
                <span className="text-gray-300">Anurag Univ (8.67 CGPA)</span>
              </div>
              <div>
                <span className="text-gray-500 block text-[10px]">PATENT INVENTOR</span>
                <span className="text-amber-400 block">AI Virtual Professor</span>
                <span className="text-gray-500 block text-[10px] mt-0.5">
                  App No: {PATENT.applicationNumber} • {PATENT.publicationDate}
                </span>
                <a
                  href={PATENT.searchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={PATENT.title}
                  className="inline-flex items-center gap-1 text-[11px] text-gray-300 hover:text-[#FFD700] transition-colors mt-1"
                >
                  <span>{PATENT.searchLabel}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
              <div>
                <span className="text-gray-500 block text-[10px]">LOCATION</span>
                <span className="text-gray-300">Hyderabad, India</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal, Architecture & Credits Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
          <div className="flex items-center gap-2">
            <span>© {currentYear} Nivritha Polaboina. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-gray-400">
              <Code2 className="w-3.5 h-3.5" />
              <span>Next.js 16 • Tailwind CSS • Three.js</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
