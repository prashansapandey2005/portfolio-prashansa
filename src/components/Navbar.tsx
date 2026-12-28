"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { openEmailModal } from "./EmailModal";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Publications", href: "#publications" },
  { name: "Achievements", href: "#achievements" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 md:px-12 py-4 ${
          scrolled 
            ? "bg-white/80 backdrop-blur-md border-b border-slate-200/50 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.03)]" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo / Initials */}
          <a href="#home" className="text-xl font-black text-gradient tracking-widest hover:scale-105 transition-transform">
            PRASHANSA
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-semibold text-slate-600 hover:text-neon-blue transition-colors relative group py-2"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-blue transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            
            <button
              type="button"
              onClick={() => openEmailModal({ title: "Hire / Collaborate", subject: "Hiring / Collaboration Opportunity" })}
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider px-4 py-2 bg-neon-blue text-white rounded-full hover:bg-neon-blue/90 hover:shadow-[0_4px_12px_rgba(59,130,246,0.3)] transition-all cursor-pointer"
            >
              Hire Me <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 transition-colors"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Sidebar Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[60px] left-0 w-full h-[calc(100vh-60px)] bg-white/95 backdrop-blur-xl z-40 lg:hidden flex flex-col items-center justify-center gap-6 border-t border-slate-200/50 overflow-y-auto py-8"
          >
            {navItems.map((item) => (
              <motion.a
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-bold text-slate-800 hover:text-neon-blue transition-colors"
              >
                {item.name}
              </motion.a>
            ))}

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                openEmailModal({ title: "Hire / Collaborate", subject: "Hiring / Collaboration Opportunity" });
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider px-6 py-3 bg-neon-blue text-white rounded-full hover:bg-neon-blue/90 transition-all mt-4 cursor-pointer"
            >
              Hire Me <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
