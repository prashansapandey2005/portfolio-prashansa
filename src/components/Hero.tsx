"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { ResumeModal } from "./ResumeModal";

export function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-12 pt-28 pb-12 overflow-hidden">

      {/* Background glowing orb */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto w-full z-10 flex flex-col md:flex-row items-center justify-between gap-16">
        {/* Left Column: Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-grow max-w-2xl text-left"
        >
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-neon-blue font-semibold tracking-wider uppercase text-sm mb-4"
          >
            AI/ML Engineer
          </motion.h2>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-slate-900">
            Hi, I&apos;m <span className="text-gradient">Prashansa Pandey</span>
          </h1>
          
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-2xl md:text-4xl font-semibold mb-6 text-slate-700"
          >
            Building advanced <span className="text-neon-purple font-bold">AI models</span> that solve real-world challenges.
          </motion.h3>
 
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed"
          >
            I am a final-year BTech CSE student, AI/ML Research Intern at IIT Bombay, and Lead of Google Developer Groups (GDG) On Campus.
          </motion.p>
 
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap gap-6"
          >
            <a href="#projects" className="group relative inline-flex items-center justify-center px-8 py-3 font-semibold text-white transition-all duration-300 bg-neon-blue border border-neon-blue rounded-full hover:bg-neon-blue/90 hover:shadow-[0_4px_20px_rgba(59,130,246,0.35)]">
              <span className="mr-2">View Projects</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="group relative inline-flex items-center justify-center px-8 py-3 font-semibold text-slate-800 transition-all duration-300 bg-slate-100 border border-slate-200 rounded-full hover:bg-slate-200/80 hover:border-slate-300 cursor-pointer"
            >
              <span className="mr-2">View Resume</span>
              <FileText className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>

        {/* Right Column: Custom Glowing Profile Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          className="flex-shrink-0 relative w-72 h-72 md:w-96 md:h-96 group"
        >
          {/* Animated Background Gradients & Glows */}
          <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue to-neon-purple rounded-[38%_62%_63%_37%_/_41%_44%_56%_59%] blur-[30px] opacity-40 group-hover:opacity-75 transition-opacity duration-700" />
          <div className="absolute -inset-2 bg-gradient-to-tr from-neon-purple to-neon-blue rounded-[38%_62%_63%_37%_/_41%_44%_56%_59%] opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
          
          {/* Custom Blob Shape Container */}
          <div className="w-full h-full rounded-[38%_62%_63%_37%_/_41%_44%_56%_59%] overflow-hidden border-2 border-white/10 group-hover:border-neon-blue/50 transition-all duration-500 shadow-2xl relative">
            <img 
              src="/profile.jpg" 
              alt="Prashansa Pandey" 
              className="w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-700"
            />
            {/* Dark premium overlay for glowing high contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
