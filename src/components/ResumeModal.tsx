"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, Mail } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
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
          className="fixed inset-0 z-[100] bg-slate-900/75 backdrop-blur-md flex items-center justify-center p-4 md:p-6 resume-no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl shadow-2xl border border-slate-200/80 flex flex-col overflow-hidden"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-slate-50 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-bold text-slate-900 text-sm md:text-base">
                  Prashansa Pandey — Resume
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  View Only • Phone Hidden
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="mailto:prashansa.pandey26@gmail.com?subject=Requesting%20Resume%20PDF"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neon-blue/10 border border-neon-blue/25 text-neon-blue text-xs font-semibold hover:bg-neon-blue/15 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Request PDF</span>
                </a>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                  aria-label="Close resume preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Protected Image View */}
            <div className="flex-1 overflow-y-auto bg-slate-200/60 p-4 md:p-6 flex justify-center select-none">
              <div className="relative w-full max-w-[780px] rounded-lg shadow-xl overflow-hidden bg-white">
                <img
                  src="/resume-preview.png"
                  alt="Prashansa Pandey Resume (phone number redacted)"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className="w-full h-auto block select-none pointer-events-none"
                />
                {/* Transparent shield layer to block casual image drag/save */}
                <div
                  className="absolute inset-0 bg-transparent"
                  onContextMenu={(e) => e.preventDefault()}
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Subtle Footer Note */}
            <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-200 text-center text-xs text-slate-500">
              For privacy, phone number is hidden and direct download is disabled. Recruiters may request the full PDF via email.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
