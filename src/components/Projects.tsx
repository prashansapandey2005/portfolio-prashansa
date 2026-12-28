"use client";

import { motion } from "framer-motion";
import { Lock, Shield, Smartphone, Brain, ScanLine, Calculator, Code2, Bot, Sparkles, FileSearch, ExternalLink } from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export function Projects() {
  return (
    <section id="projects" className="py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-12 flex items-center text-slate-900">
            <span className="w-12 h-1 bg-neon-purple mr-6 rounded-full"></span>
            Featured Projects
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">

          {/* Project 0: RAG System for Government Documents - Spans 3 columns */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="rounded-2xl bg-indigo-100/50 backdrop-blur-xl border border-indigo-200/70 shadow-[0_8px_32px_rgba(37,99,235,0.05)] p-8 md:col-span-3 group relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_rgba(37,99,235,0.1)] hover:border-indigo-400/50"
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-neon-blue/10 blur-[90px] rounded-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>

            <div>
              <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                <div className="p-3 bg-white/80 rounded-xl border border-indigo-200/60 group-hover:border-neon-blue/40 transition-colors">
                  <FileSearch className="w-8 h-8 text-neon-blue" />
                </div>
                <div className="flex flex-wrap gap-2 justify-end">
                  <span className="px-3 py-1 text-xs font-semibold bg-neon-blue/10 text-neon-blue rounded-full border border-neon-blue/20">Qdrant</span>
                  <span className="px-3 py-1 text-xs font-semibold bg-neon-purple/10 text-neon-purple rounded-full border border-neon-purple/20">Groq API</span>
                  <span className="px-3 py-1 text-xs font-semibold bg-white/75 text-slate-600 rounded-full border border-slate-200/70">Hugging Face</span>
                  <span className="px-3 py-1 text-xs font-semibold bg-white/75 text-slate-600 rounded-full border border-slate-200/70">Streamlit</span>
                  <span className="px-3 py-1 text-xs font-semibold bg-white/75 text-slate-600 rounded-full border border-slate-200/70">OCR</span>
                  <span className="px-3 py-1 text-xs font-semibold bg-white/75 text-slate-600 rounded-full border border-slate-200/70">Python</span>
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mb-3 text-slate-900 group-hover:text-neon-blue transition-colors">
                RAG System for Government Documents
              </h3>
              <ul className="text-slate-700 text-sm space-y-2 mb-6 list-disc list-inside max-w-4xl leading-relaxed">
                <li>Built and deployed a RAG application for government documents, using semantic chunking and Qdrant vector retrieval to ground legal comparisons in source text.</li>
                <li>Resolved text extraction failures on scanned documents by building dual-path ingestion with OCR fallback.</li>
                <li>Tracked replaced policies and raised alerts by adding metadata parsing and a supersession graph.</li>
              </ul>

              <div className="flex flex-wrap gap-3 mb-4">
                <a
                  href="https://retrieval-augmented-generation-rag-system.streamlit.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neon-blue text-white text-xs font-bold hover:bg-neon-blue/90 hover:shadow-[0_4px_12px_rgba(37,99,235,0.3)] transition-all w-fit"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                </a>
                <a
                  href="https://github.com/prashansapandey2005/Retrieval-Augmented-Generation-RAG-System-For-Govt.docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/80 border border-indigo-200 text-xs font-bold text-blue-700 hover:bg-blue-50 hover:border-blue-300 transition-all w-fit"
                >
                  <GithubIcon className="w-3.5 h-3.5" /> View Repository ↗
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-500 mt-auto border-t border-indigo-200/50 pt-4">
              <span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-neon-blue" /> Deployed RAG Application</span>
              <span>June 2026</span>
            </div>
          </motion.div>
          
          {/* Project 1: MediBot AI - Spans 2 columns */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl bg-purple-100/45 backdrop-blur-xl border border-purple-200/60 shadow-[0_8px_32px_rgba(176,38,255,0.04)] p-8 md:col-span-2 group relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_rgba(176,38,255,0.08)] hover:border-purple-400/40"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/5 blur-[80px] rounded-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-100 group-hover:border-neon-purple/30 transition-colors">
                  <Bot className="w-8 h-8 text-neon-purple" />
                </div>
                <div className="flex flex-wrap gap-2 justify-end max-w-[70%]">
                  <span className="px-3 py-1 text-xs font-semibold bg-neon-purple/10 text-neon-purple rounded-full border border-neon-purple/20">Ollama</span>
                  <span className="px-3 py-1 text-xs font-semibold bg-neon-purple/10 text-neon-purple rounded-full border border-neon-purple/20">Gemma 4B</span>
                  <span className="px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full border border-slate-200/50">RAG</span>
                  <span className="px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full border border-slate-200/50">Python</span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-neon-purple transition-colors">MediBot AI</h3>
              <p className="text-slate-600 mb-4 leading-relaxed text-sm">
                An offline, multilingual AI assistant enabling intelligent medical query handling across 140+ languages through scalable prototype workflows.
              </p>
              
              <ul className="text-slate-600 text-sm space-y-2 mb-4 list-disc list-inside">
                <li>Built an offline multilingual AI assistant utilizing Python and Retrieval-Augmented Generation (RAG) for intelligent query processing.</li>
                <li>Integrated Gemma 4B via Ollama and optimized deployment on low-resource systems using modular, production-grade code.</li>
              </ul>

              <a 
                href="https://github.com/prashansapandey2005/Medibot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-50 border border-purple-100 text-xs font-bold text-purple-700 hover:bg-purple-100 hover:border-purple-200 transition-all w-fit mb-4"
              >
                <GithubIcon className="w-3.5 h-3.5" /> View Repository ↗
              </a>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-slate-400 mt-auto border-t border-slate-100 pt-4">
              <span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5" /> Generative AI</span>
              <span className="flex items-center gap-1"> Aug 2025</span>
            </div>
          </motion.div>

          {/* Project 2: Flower Classifier - Spans 1 column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl bg-blue-100/45 backdrop-blur-xl border border-blue-200/60 shadow-[0_8px_32px_rgba(59,130,246,0.04)] p-8 group relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_rgba(59,130,246,0.08)] hover:border-blue-400/40"
          >
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-neon-blue/5 blur-[60px] rounded-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 group-hover:border-neon-blue/30 transition-colors">
                  <Brain className="w-8 h-8 text-neon-blue" />
                </div>
                <div className="flex gap-2">
                  <span className="px-2.5 py-1 text-xs font-semibold bg-neon-blue/10 text-neon-blue rounded-full border border-neon-blue/20">VGG16</span>
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-neon-blue transition-colors">Flower Classifier</h3>
              <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                An advanced image classification system utilizing deep learning to identify various flower species with high accuracy.
              </p>

              <a 
                href="https://github.com/prashansapandey2005/Flower-Detection-Image-Classifier"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 border border-blue-100 text-xs font-bold text-blue-700 hover:bg-blue-100 hover:border-blue-200 transition-all w-fit mb-4"
              >
                <GithubIcon className="w-3.5 h-3.5" /> View Repository ↗
              </a>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto border-t border-slate-100 pt-4">
              <span className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full border border-slate-200/50">OpenCV</span>
              <span className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full border border-slate-200/50">Python</span>
            </div>
          </motion.div>

          {/* Project 3: FlowCycle (Project Awaaz) - Spans 2 columns */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-2xl bg-sky-100/45 backdrop-blur-xl border border-sky-200/60 shadow-[0_8px_32px_rgba(59,130,246,0.04)] p-8 md:col-span-2 group relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_rgba(59,130,246,0.08)] hover:border-sky-400/40"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/5 blur-[80px] rounded-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <Shield className="w-8 h-8 text-neon-blue" />
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 text-xs font-semibold bg-neon-blue/10 text-neon-blue rounded-full border border-neon-blue/20">Flutter</span>
                  <span className="px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full border border-slate-200/50">Dart</span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-neon-blue transition-colors">FlowCycle (Project Awaaz)</h3>
              <p className="text-slate-600 mb-4 leading-relaxed text-sm">
                A secure, privacy-first application featuring a period tracker decoy. Beneath the surface, it houses a highly secure, encrypted evidence vault for users needing discrete protection. Features complex state management and encrypted local storage.
              </p>

              <a 
                href="https://github.com/prashansapandey2005/Flowcycle-Android-based-App-Project-Awaaz-"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 border border-blue-100 text-xs font-bold text-blue-700 hover:bg-blue-100 hover:border-blue-200 transition-all w-fit mb-4"
              >
                <GithubIcon className="w-3.5 h-3.5" /> View Repository ↗
              </a>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-slate-400 mt-auto border-t border-slate-100 pt-4">
              <span className="flex items-center gap-1"><Smartphone className="w-3.5 h-3.5" /> Mobile App</span>
              <span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5" /> Encrypted Vault</span>
            </div>
          </motion.div>

          {/* Project 4: Dog Breed Classifier - Spans 1 column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="rounded-2xl bg-pink-100/45 backdrop-blur-xl border border-pink-200/60 shadow-[0_8px_32px_rgba(236,72,153,0.04)] p-8 group relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_rgba(236,72,153,0.08)] hover:border-pink-400/40"
          >
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-pink-500/5 blur-[60px] rounded-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-pink-50 rounded-xl border border-pink-100 group-hover:border-pink-500/30 transition-colors">
                  <ScanLine className="w-8 h-8 text-pink-500" />
                </div>
                <div className="flex flex-wrap gap-2 justify-end">
                  <span className="px-2.5 py-1 text-xs font-semibold bg-pink-500/10 text-pink-600 rounded-full border border-pink-500/20">CNN</span>
                  <span className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full border border-slate-200/50">AWS</span>
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-pink-500 transition-colors">Dog Breed Classifier</h3>
              <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                A CNN-based image classifier achieving 87.5% accuracy using pre-trained VGG architectures and large-scale datasets from ImageNet.
              </p>

              <a 
                href="https://github.com/prashansapandey2005/Pre-trained-Image-Classifier-To-Identify-Dog-Breeds"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-pink-50 border border-pink-100 text-xs font-bold text-pink-700 hover:bg-pink-100 hover:border-pink-200 transition-all w-fit mb-4"
              >
                <GithubIcon className="w-3.5 h-3.5" /> View Repository ↗
              </a>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto border-t border-slate-100 pt-4">
              <span className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full border border-slate-200/50">TensorFlow</span>
              <span className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full border border-slate-200/50">Oct 2024</span>
            </div>
          </motion.div>

          {/* Project 5: BeautyBill - Spans 3 columns */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="rounded-2xl bg-slate-100/60 backdrop-blur-xl border border-slate-200/65 shadow-[0_8px_32px_rgba(15,23,42,0.03)] p-8 md:col-span-3 group relative overflow-hidden flex flex-col md:flex-row gap-8 items-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_rgba(15,23,42,0.08)] hover:border-slate-350/40"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-neon-blue/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
            
            <div className="flex-shrink-0 p-6 bg-slate-50 rounded-2xl border border-slate-200/50 group-hover:border-slate-300 transition-colors">
              <Calculator className="w-12 h-12 text-slate-600 group-hover:text-slate-800 transition-colors" />
            </div>
            
            <div className="flex-grow">
              <h3 className="text-2xl font-bold mb-3 text-slate-900">BeautyBill</h3>
              <p className="text-slate-600 mb-4 max-w-3xl leading-relaxed text-sm">
                A robust business management and billing system built entirely from scratch. Designed with strict adherence to Object-Oriented Programming (OOP) principles to ensure scalability, maintainability, and clean code architecture.
              </p>
              
              <div className="flex flex-wrap gap-4 items-center justify-between mt-4">
                <div className="flex gap-2">
                  <span className="px-3 py-1 text-xs font-semibold bg-slate-800 text-white rounded-full border border-slate-700 flex items-center gap-1"><Code2 className="w-3 h-3" /> C++</span>
                  <span className="px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full border border-slate-200/50">OOP</span>
                  <span className="px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-600 rounded-full border border-slate-200/50">Data Structures</span>
                </div>

                <a 
                  href="https://github.com/prashansapandey2005/BeautyBill"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 border border-blue-100 text-xs font-bold text-blue-700 hover:bg-blue-100 hover:border-blue-200 transition-all w-fit"
                >
                  <GithubIcon className="w-3.5 h-3.5" /> View Repository ↗
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

