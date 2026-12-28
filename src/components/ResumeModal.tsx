"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { openEmailModal } from "./EmailModal";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface HotspotLink {
  label: string;
  href: string;
  left: string;
  top: string;
  width: string;
  height: string;
  external?: boolean;
}

const RESUME_LINKS: HotspotLink[] = [
  {
    label: "Email",
    href: "mailto:prashansa.pandey26@gmail.com",
    left: "39.19%",
    top: "7.49%",
    width: "21.62%",
    height: "1.45%",
  },
  {
    label: "GitHub Profile",
    href: "https://github.com/prashansapandey2005",
    left: "26.54%",
    top: "8.87%",
    width: "22.68%",
    height: "1.45%",
    external: true,
  },
  {
    label: "LinkedIn Profile",
    href: "https://www.linkedin.com/in/prashansa-pandey",
    left: "50.32%",
    top: "8.87%",
    width: "23.14%",
    height: "1.45%",
    external: true,
  },
  {
    label: "Google Scholar Profile",
    href: "https://scholar.google.com/citations?hl=en&user=mF1hynQAAAAJ",
    left: "39.62%",
    top: "10.21%",
    width: "20.76%",
    height: "1.45%",
    external: true,
  },
  {
    label: "RAG System Live Demo",
    href: "https://retrieval-augmented-generation-rag-system.streamlit.app",
    left: "49.03%",
    top: "39.55%",
    width: "8.01%",
    height: "1.6%",
    external: true,
  },
  {
    label: "RAG System GitHub",
    href: "https://github.com/prashansapandey2005/Retrieval-Augmented-Generation-RAG-System-For-Govt.docs",
    left: "58.25%",
    top: "39.55%",
    width: "5.72%",
    height: "1.6%",
    external: true,
  },
  {
    label: "MediBot AI GitHub",
    href: "https://github.com/prashansapandey2005/Medibot",
    left: "52.41%",
    top: "49.74%",
    width: "5.72%",
    height: "1.6%",
    external: true,
  },
  {
    label: "AWS AI/ML Scholar Certificate",
    href: "http://www.udacity.com/certificate/e/266c5646-8b40-11ef-b8fb-5b9745b1b93f",
    left: "20.00%",
    top: "78.16%",
    width: "7.75%",
    height: "1.5%",
    external: true,
  },
  {
    label: "GDG On Campus Lead Proof",
    href: "https://drive.google.com/file/d/1hUkoiCkkFjUFbpdXn8nRzK8IFhvoLJJV/view?usp=sharing",
    left: "27.96%",
    top: "81.30%",
    width: "4.24%",
    height: "1.5%",
    external: true,
  },
  {
    label: "Springer Nature Book Chapter",
    href: "https://link.springer.com/chapter/10.1007/978-3-032-18782-6_7",
    left: "19.74%",
    top: "88.93%",
    width: "6.12%",
    height: "1.65%",
    external: true,
  },
  {
    label: "NPTEL Certificate",
    href: "https://drive.google.com/file/d/1l_aqIYpddrV1dp-4ncNre8epZTnzhFas/view?usp=sharing",
    left: "57.43%",
    top: "93.51%",
    width: "7.75%",
    height: "1.5%",
    external: true,
  },
];

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!isOpen) {
      setZoom(1);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const zoomOut = () => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))));
  const zoomIn = () => setZoom((z) => Math.min(2, Number((z + 0.15).toFixed(2))));
  const resetZoom = () => setZoom(1);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          onContextMenu={(e) => e.preventDefault()}
          className="fixed inset-0 z-[100] bg-slate-900/75 backdrop-blur-md flex items-center justify-center p-3 md:p-6 resume-no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[92vh] bg-white rounded-2xl shadow-2xl border border-slate-200/80 flex flex-col overflow-hidden"
          >
            {/* Header Bar */}
            <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 md:px-5 py-3 bg-slate-50 border-b border-slate-200">
              <span className="font-bold text-slate-900 text-sm md:text-base">
                Prashansa Pandey — Resume
              </span>

              <div className="flex items-center gap-2">
                {/* Zoom Controls */}
                <div className="hidden sm:flex items-center gap-1 bg-white border border-slate-200 rounded-lg px-1 py-0.5">
                  <button
                    type="button"
                    onClick={zoomOut}
                    disabled={zoom <= 0.7}
                    className="p-1 text-slate-600 hover:text-slate-900 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-semibold text-slate-600 w-10 text-center tabular-nums">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={zoomIn}
                    disabled={zoom >= 2}
                    className="p-1 text-slate-600 hover:text-slate-900 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  {zoom !== 1 && (
                    <button
                      type="button"
                      onClick={resetZoom}
                      className="p-1 text-slate-500 hover:text-slate-900 border-l border-slate-200 pl-1.5 cursor-pointer"
                      aria-label="Reset zoom"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => openEmailModal({ title: "Request Resume PDF", subject: "Requesting Resume PDF" })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neon-blue/10 border border-neon-blue/25 text-neon-blue text-xs font-semibold hover:bg-neon-blue/15 transition-colors cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Request PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                  aria-label="Close resume preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable & Zoomable Resume Canvas */}
            <div className="flex-1 min-h-0 overflow-auto overscroll-contain bg-slate-200/75 p-4 md:p-6 select-none">
              <div
                className="relative mx-auto rounded-lg shadow-xl bg-white overflow-hidden transition-[width] duration-150"
                style={{ width: `${Math.round(zoom * 100)}%`, maxWidth: zoom === 1 ? "780px" : "none", minWidth: "320px" }}
              >
                <img
                  src="/resume-preview.png"
                  alt="Prashansa Pandey Resume"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className="w-full h-auto block select-none pointer-events-none"
                />

                {/* Transparent shield over image (blocks casual drag/save while keeping links clickable above) */}
                <div
                  className="absolute inset-0 bg-transparent z-10"
                  onContextMenu={(e) => e.preventDefault()}
                  aria-hidden="true"
                />

                {/* Interactive Clickable Link Hotspots */}
                {RESUME_LINKS.map((link) =>
                  link.href.startsWith("mailto:") ? (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => openEmailModal({ title: "Get in Touch", subject: "Hello Prashansa!" })}
                      aria-label={link.label}
                      title={link.label}
                      onContextMenu={(e) => e.preventDefault()}
                      className="absolute z-20 rounded-sm hover:bg-blue-500/15 hover:ring-1 hover:ring-blue-500/35 transition-colors cursor-pointer"
                      style={{
                        left: link.left,
                        top: link.top,
                        width: link.width,
                        height: link.height,
                      }}
                    />
                  ) : (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      aria-label={link.label}
                      title={link.label}
                      onContextMenu={(e) => e.preventDefault()}
                      draggable={false}
                      className="absolute z-20 rounded-sm hover:bg-blue-500/15 hover:ring-1 hover:ring-blue-500/35 transition-colors cursor-pointer"
                      style={{
                        left: link.left,
                        top: link.top,
                        width: link.width,
                        height: link.height,
                      }}
                    />
                  )
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
