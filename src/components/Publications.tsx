"use client";

import { motion } from "framer-motion";
import { BookOpen, ExternalLink, ChevronRight, GraduationCap } from "lucide-react";

export function Publications() {
  return (
    <section id="publications" className="py-20 px-6 md:px-12 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-purple/15 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center text-slate-900">
            <span className="w-12 h-1 bg-neon-purple mr-6 rounded-full"></span>
            Research & Publications
          </h2>
          <p className="text-slate-600 text-lg ml-18 mb-12 max-w-2xl">
            Contributing to the scientific community at the intersection of Generative AI and modern healthcare systems.
          </p>
        </motion.div>
 
        {/* High-Impact Spotlight Publication Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative glass-card p-8 md:p-12 border border-slate-200/60 overflow-hidden group hover:border-neon-purple/40 transition-all duration-500 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(176,38,255,0.08)]"
        >
          {/* Spotlight Glow */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-neon-purple/5 blur-[100px] rounded-full group-hover:bg-neon-purple/10 transition-all duration-700" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            {/* Left: Book Cover / Icon Visual */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-slate-200/50 group-hover:border-neon-purple/20 transition-all duration-500 text-center relative h-full">
              <div className="w-16 h-16 bg-neon-purple/10 rounded-full flex items-center justify-center mb-4 border border-neon-purple/20 group-hover:scale-110 transition-transform">
                <BookOpen className="w-8 h-8 text-neon-purple" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-neon-purple mb-2">Book Chapter</span>
              <h4 className="text-sm font-bold text-slate-800 mb-1">Springer Nature</h4>
              <p className="text-xs text-slate-500">Cognitive Systems Monographs</p>
              <div className="mt-4 px-3 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-[10px] font-bold text-neon-purple">
                Volume 46 • May 2026
              </div>
            </div>
 
            {/* Right: Detailed Recruiter-Catching Info */}
            <div className="lg:col-span-8 flex flex-col justify-between h-full">
              <div>
                {/* Book Series Title */}
                <span className="text-xs font-bold text-slate-500 tracking-wide block mb-2 uppercase">
                  Published In: The Role of Generative AI in Cognitive Diseases Diagnosis, Treatment Planning, and Future Healthcare
                </span>
 
                {/* Chapter Title */}
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4 leading-tight group-hover:text-neon-purple transition-colors">
                  AI-Generated Digital Twins for Cognitive Disease Simulation
                </h3>
 
                {/* Abstract Preview */}
                <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
                  This peer-reviewed book chapter explores the groundbreaking application of AI-driven Digital Twins to simulate cognitive disease progression. By synthesizing patient-specific biomedical data, the proposed architecture enables predictive treatment planning, cognitive decline modeling, and adaptive therapeutic interventions for healthcare environments.
                </p>
 
                {/* Key Research Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <ChevronRight className="w-4 h-4 text-neon-purple" />
                    <span>Cognitive Disease Modeling</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <ChevronRight className="w-4 h-4 text-neon-purple" />
                    <span>Generative Patient Twins</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <ChevronRight className="w-4 h-4 text-neon-purple" />
                    <span>Predictive Diagnostics</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <ChevronRight className="w-4 h-4 text-neon-purple" />
                    <span>Adaptive Treatment Planning</span>
                  </div>
                </div>
              </div>
 
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 items-center mt-auto">
                <a 
                  href="https://link.springer.com/chapter/10.1007/978-3-032-18782-6_7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-white bg-neon-purple rounded-xl hover:bg-neon-purple/90 hover:shadow-[0_4px_15px_rgba(176,38,255,0.3)] transition-all text-sm group"
                >
                  <span>Read Chapter on Springer Nature</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a 
                  href="https://scholar.google.com/citations?hl=en&user=mF1hynQAAAAJ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-slate-800 bg-white/80 border border-slate-200 rounded-xl hover:bg-blue-50 hover:border-blue-300 hover:text-neon-blue transition-all text-sm group"
                >
                  <GraduationCap className="w-4 h-4 text-neon-blue" />
                  <span>Google Scholar Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
