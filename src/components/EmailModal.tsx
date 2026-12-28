"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Copy, Check, ExternalLink } from "lucide-react";

const EMAIL = "prashansa.pandey26@gmail.com";

export interface EmailModalPayload {
  subject?: string;
  title?: string;
}

export function openEmailModal(payload?: EmailModalPayload) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<EmailModalPayload>("open-email-modal", { detail: payload }));
}

export function EmailModalHost() {
  const [isOpen, setIsOpen] = useState(false);
  const [subject, setSubject] = useState("Hello Prashansa!");
  const [title, setTitle] = useState("Get in Touch");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<EmailModalPayload>).detail;
      setSubject(detail?.subject || "Hello Prashansa!");
      setTitle(detail?.title || "Get in Touch");
      setCopied(false);
      setIsOpen(true);
    };
    window.addEventListener("open-email-modal", handler);
    return () => window.removeEventListener("open-email-modal", handler);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for older browsers / restricted clipboard contexts
      const input = document.createElement("input");
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const encodedSubject = encodeURIComponent(subject);
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodedSubject}`;
  const mailtoUrl = `mailto:${EMAIL}?subject=${encodedSubject}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[120] bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 md:p-7 relative"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Close email dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200/70 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-neon-blue" />
            </div>

            <h3 className="text-xl font-extrabold text-slate-900 mb-1">{title}</h3>
            <p className="text-sm text-slate-500 mb-5">
              Copy the email address or compose directly in Gmail.
            </p>

            {/* Copyable Email Box */}
            <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 mb-5">
              <span className="text-sm font-semibold text-slate-800 truncate select-all">
                {EMAIL}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  copied
                    ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-neon-blue/40 hover:text-neon-blue"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2.5">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-neon-blue text-white text-sm font-semibold hover:bg-neon-blue/90 hover:shadow-[0_4px_14px_rgba(37,99,235,0.3)] transition-all"
              >
                <span>Open in Gmail</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={mailtoUrl}
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-200/75 transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Open Default Mail App</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
