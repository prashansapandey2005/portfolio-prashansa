"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, ChevronRight, Sparkles } from "lucide-react";

const highlights = [
  "Develop and organize datasets for floor plan analysis and furniture layout generation.",
  "Annotate, preprocess and validate data for spatial scene understanding tasks.",
  "Support ongoing research in deep learning-based architectural layout generation.",
];

const tags = [
  "Dataset Curation",
  "Spatial Scene Understanding",
  "Floor Plan Analysis",
  "Deep Learning",
  "Computer Vision",
];

export function Experience() {
  return (
    <section id="experience" className="py-20 px-6 md:px-12 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-neon-blue/15 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center text-slate-900">
            <span className="w-12 h-1 bg-neon-blue mr-6 rounded-full"></span>
            Experience
          </h2>
          <p className="text-slate-600 text-lg md:ml-18 mb-12 max-w-2xl">
            Hands-on AI/ML research building datasets and deep learning pipelines for spatial intelligence.
          </p>
        </motion.div>

        {/* Timeline / Experience Spotlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl bg-blue-100/45 backdrop-blur-xl border border-blue-200/70 shadow-[0_10px_35px_rgba(37,99,235,0.06)] p-8 md:p-10 group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_50px_rgba(37,99,235,0.1)] hover:border-blue-400/50"
        >
          {/* Decorative glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-neon-blue/10 blur-[90px] rounded-full pointer-events-none transition-transform duration-700 group-hover:scale-125" />

          {/* Left accent bar */}
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-neon-blue to-neon-purple opacity-80" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-start gap-8">
            {/* Icon & Status Column */}
            <div className="flex flex-row lg:flex-col items-center lg:items-start gap-4 lg:w-64 shrink-0">
              <div className="p-4 bg-white/80 rounded-2xl border border-blue-200/60 shadow-sm group-hover:scale-105 transition-transform">
                <Briefcase className="w-8 h-8 text-neon-blue" />
              </div>

              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold uppercase tracking-wider w-fit">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Current Role
                </span>

                <div className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
                  <Calendar className="w-4 h-4 text-neon-blue shrink-0" />
                  <span>October – Present</span>
                </div>

                <div className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
                  <MapPin className="w-4 h-4 text-neon-purple shrink-0" />
                  <span>IIT Bombay</span>
                </div>
              </div>
            </div>

            {/* Details Column */}
            <div className="flex-grow">
              <div className="mb-5">
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 group-hover:text-neon-blue transition-colors">
                  AI/ML Research Intern
                </h3>
                <p className="text-base md:text-lg font-semibold text-blue-700 mt-1 flex items-center gap-2">
                  <span>Indian Institute of Technology (IIT) Bombay</span>
                </p>
              </div>

              <ul className="space-y-3 mb-6">
                {highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700 text-sm md:text-base leading-relaxed">
                    <ChevronRight className="w-5 h-5 text-neon-blue shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-blue-200/50">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-white/80 border border-blue-200/70 text-blue-700">
                  <Sparkles className="w-3 h-3" /> Spatial AI Research
                </span>
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-white/70 border border-slate-200/70 text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 glass-card p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-300/40"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-neon-purple block mb-1">
              Education
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              B.Tech in Computer Science &amp; Engineering
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              IPS College of Technology &amp; Management, Gwalior (M.P.), India
            </p>
          </div>
          <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 sm:gap-1.5 shrink-0">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200/70">
              2023 – 2027
            </span>
            <span className="text-sm font-bold text-slate-700">
              CGPA: 7.75
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
