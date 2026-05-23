"use client";

import { motion } from "framer-motion";
import { Award, Users, Star, ArrowUpRight } from "lucide-react";

const achievements = [
  {
    icon: <Award className="w-8 h-8 text-yellow-500" />,
    badge: "Scholarship",
    title: "AWS AI/ML Scholar",
    subtitle: "2024 Winter Cohort • Udacity & AWS",
    metric: "Top 0.5% Selected",
    description: "Awarded the highly competitive AWS AI/ML Scholarship. Mastered deep learning workflows, AWS cloud model deployment, and generative AI architectures, culminating in certified advanced projects.",
    color: "from-yellow-400/20 to-transparent",
    borderColor: "group-hover:border-yellow-400/50",
    shadowColor: "hover:shadow-[0_20px_40px_rgba(250,204,21,0.08)]",
    textColor: "text-yellow-600"
  },
  {
    icon: <Users className="w-8 h-8 text-neon-blue" />,
    badge: "Leadership",
    title: "GDG On Campus Lead",
    subtitle: "IPS Group of Colleges, Gwalior",
    metric: "Google Campus Lead",
    description: "Appointed by Google Developers to lead the GDG community on campus. Empowering 1000+ students by organizing technical hackathons, workshops, and fostering a collaborative developer ecosystem.",
    color: "from-neon-blue/20 to-transparent",
    borderColor: "group-hover:border-neon-blue/50",
    shadowColor: "hover:shadow-[0_20px_40px_rgba(59,130,246,0.08)]",
    textColor: "text-neon-blue"
  },
  {
    icon: <Star className="w-8 h-8 text-pink-500" />,
    badge: "Open Source",
    title: "Campus Ambassador",
    subtitle: "GirlScript Summer of Code 2025",
    description: "Selected to drive open-source contributions on campus. Mentoring and onboarding junior developers to collaborate on production-ready projects and complete impact-driven codebase enhancements.",
    metric: "Open Source Mentor",
    color: "from-pink-500/20 to-transparent",
    borderColor: "group-hover:border-pink-500/50",
    shadowColor: "hover:shadow-[0_20px_40px_rgba(236,72,153,0.08)]",
    textColor: "text-pink-600"
  }
];

export function Achievements() {
  return (
    <section id="achievements" className="py-20 px-6 md:px-12 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center text-slate-900">
            <span className="w-12 h-1 bg-neon-blue mr-6 rounded-full"></span>
            Achievements & Leadership
          </h2>
          <p className="text-slate-600 text-lg ml-18 mb-12 max-w-2xl">
            Demonstrating active technical leadership, community advocacy, and academic excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`glass-card p-8 group relative overflow-hidden flex flex-col justify-between border border-slate-200/60 ${item.borderColor} ${item.shadowColor} transition-all duration-500`}
            >
              {/* Top Gradient Stripe */}
              <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${item.color} opacity-40 group-hover:opacity-100 transition-opacity`}></div>
              
              <div>
                {/* Header Section */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/50 group-hover:bg-slate-100 group-hover:border-slate-300 transition-all shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200/50 ${item.textColor}`}>
                      {item.badge}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 mt-2">
                      {item.metric}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2 group-hover:text-neon-blue transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold text-slate-500 mb-4">
                  {item.subtitle}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Recruiter Glow Metric Border */}
              <div className="border-t border-slate-100 pt-4 mt-auto flex items-center justify-between text-xs font-bold text-slate-400 group-hover:text-slate-800 transition-colors">
                <span>Verification / Details Available</span>
                <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
