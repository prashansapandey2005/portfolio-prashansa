"use client";

import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink, Award, GraduationCap } from "lucide-react";

const certifications = [
  {
    icon: <GraduationCap className="w-7 h-7 text-neon-purple" />,
    issuer: "NPTEL",
    badge: "AI & LLMs",
    title: "Fundamentals of Generative AI and Large Language Models",
    description:
      "Completed coursework covering transformer architectures, prompt engineering, retrieval-augmented generation, fine-tuning, and real-world LLM applications.",
    url: "https://drive.google.com/file/d/1l_aqIYpddrV1dp-4ncNre8epZTnzhFas/view",
    cta: "View NPTEL Certificate",
    tags: ["Generative AI", "Large Language Models", "NPTEL"],
    cardStyle:
      "bg-purple-100/45 border-purple-200/60 hover:border-purple-400/50 hover:shadow-[0_25px_50px_rgba(139,92,246,0.1)]",
    iconBg: "bg-white/80 border-purple-200/60",
    badgeStyle: "bg-purple-50 text-purple-700 border-purple-200/70",
    btnStyle:
      "bg-neon-purple text-white hover:bg-neon-purple/90 hover:shadow-[0_4px_15px_rgba(139,92,246,0.3)]",
    glowColor: "bg-neon-purple/10",
  },
  {
    icon: <Award className="w-7 h-7 text-neon-blue" />,
    issuer: "Google Developer Groups",
    badge: "Leadership",
    title: "GDG On Campus Lead Certificate",
    description:
      "Official certificate awarded for serving as the Google Developer Groups (GDG) On Campus Lead, driving technical events, workshops, and community growth.",
    url: "https://drive.google.com/file/d/1hUkoiCkkFjUFbpdXn8nRzK8IFhvoLJJV/view",
    cta: "View GDG Certificate",
    tags: ["Google Developers", "Community Lead", "GDG On Campus"],
    cardStyle:
      "bg-blue-100/45 border-blue-200/60 hover:border-blue-400/50 hover:shadow-[0_25px_50px_rgba(37,99,235,0.1)]",
    iconBg: "bg-white/80 border-blue-200/60",
    badgeStyle: "bg-blue-50 text-blue-700 border-blue-200/70",
    btnStyle:
      "bg-neon-blue text-white hover:bg-neon-blue/90 hover:shadow-[0_4px_15px_rgba(37,99,235,0.3)]",
    glowColor: "bg-neon-blue/10",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-20 px-6 md:px-12 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center text-slate-900">
            <span className="w-12 h-1 bg-neon-purple mr-6 rounded-full"></span>
            Certifications
          </h2>
          <p className="text-slate-600 text-lg md:ml-18 mb-12 max-w-2xl">
            Verified credentials in generative AI, large language models, and developer community leadership.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className={`rounded-2xl backdrop-blur-xl border shadow-[0_8px_32px_rgba(15,23,42,0.04)] p-8 group relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${cert.cardStyle}`}
            >
              <div
                className={`absolute -top-20 -right-20 w-56 h-56 ${cert.glowColor} blur-[70px] rounded-full pointer-events-none transition-transform duration-500 group-hover:scale-125`}
              />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3.5 rounded-2xl border shadow-sm ${cert.iconBg}`}>
                    {cert.icon}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${cert.badgeStyle}`}
                  >
                    <BadgeCheck className="w-3.5 h-3.5" />
                    {cert.badge}
                  </span>
                </div>

                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  {cert.issuer}
                </p>
                <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-3 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-semibold bg-white/75 text-slate-600 rounded-full border border-slate-200/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-slate-200/50 mt-auto">
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${cert.btnStyle}`}
                >
                  <span>{cert.cta}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
