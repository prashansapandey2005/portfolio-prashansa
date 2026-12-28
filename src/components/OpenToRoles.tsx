"use client";

import { motion } from "framer-motion";
import { Compass, BrainCircuit, Layers, ArrowRight } from "lucide-react";
import { openEmailModal } from "./EmailModal";

const aiRoles = [
  "AI / ML Engineer",
  "ML Research Engineer",
  "Generative AI Engineer",
  "Computer Vision Engineer",
  "Applied AI Engineer",
  "NLP / LLM Engineer",
  "Data Scientist",
];

const productRoles = [
  "AI Product Manager",
  "Associate Product Manager (APM)",
  "Technical Product Manager",
  "Product Management",
];

export function OpenToRoles() {
  return (
    <section id="open-to-roles" className="py-20 px-6 md:px-12 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-neon-blue/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-neon-purple/15 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative glass-card p-8 md:p-12 border border-slate-300/50 overflow-hidden"
        >
          {/* Decorative top gradient bar */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-neon-blue via-neon-purple to-pink-500" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Final Year • Open to Opportunities
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 flex items-center gap-3">
                <Compass className="w-8 h-8 text-neon-blue shrink-0" />
                <span>Roles I&apos;m Looking For</span>
              </h2>
              <p className="text-slate-600 mt-3 max-w-2xl text-sm md:text-base leading-relaxed">
                As a final-year BTech CSE student currently interning in AI/ML research at IIT Bombay, I&apos;m actively seeking impactful internships and full-time roles across AI engineering, research, and product management.
              </p>
            </div>

            <button
              type="button"
              onClick={() => openEmailModal({ title: "Discuss a Role", subject: "Role Opportunity - Prashansa Pandey" })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neon-blue text-white font-semibold text-sm hover:bg-neon-blue/90 hover:shadow-[0_4px_18px_rgba(37,99,235,0.35)] transition-all shrink-0 w-fit group cursor-pointer"
            >
              <span>Let&apos;s Talk Roles</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* AI / ML Roles Card */}
            <div className="rounded-2xl bg-blue-100/45 border border-blue-200/60 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-white/80 border border-blue-200/60">
                  <BrainCircuit className="w-5 h-5 text-neon-blue" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">AI / ML & Research</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {aiRoles.map((role) => (
                  <span
                    key={role}
                    className="px-3.5 py-2 rounded-full text-xs md:text-sm font-semibold bg-white/85 border border-blue-200/70 text-slate-800 shadow-[0_2px_8px_rgba(37,99,235,0.06)] hover:border-neon-blue/50 hover:text-neon-blue transition-colors cursor-default"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Product Management Roles Card */}
            <div className="rounded-2xl bg-purple-100/45 border border-purple-200/60 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-white/80 border border-purple-200/60">
                  <Layers className="w-5 h-5 text-neon-purple" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Product Management</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {productRoles.map((role) => (
                  <span
                    key={role}
                    className="px-3.5 py-2 rounded-full text-xs md:text-sm font-semibold bg-white/85 border border-purple-200/70 text-slate-800 shadow-[0_2px_8px_rgba(139,92,246,0.06)] hover:border-neon-purple/50 hover:text-neon-purple transition-colors cursor-default"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
