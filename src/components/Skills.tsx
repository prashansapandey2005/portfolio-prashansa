"use client";

import { motion, Variants } from "framer-motion";

const skills = {
  languages: ["Python", "C/C++", "Dart"],
  dlFrameworks: [
    "PyTorch",
    "TensorFlow/Keras",
    "Torchvision",
    "Scikit-learn",
    "NumPy",
    "Pandas",
    "Matplotlib",
    "OpenCV",
  ],
  aiMlTechniques: [
    "Deep Learning",
    "Computer Vision",
    "Convolutional Neural Networks (CNN)",
    "Retrieval Augmented Generation (RAG)",
    "Large Language Models (LLMs)",
    "Multimodal Systems",
    "Transfer Learning",
  ],
  toolsPlatforms: [
    "Git",
    "Jupyter Notebook",
    "Google Colab",
    "VS Code",
    "AWS",
    "MS Excel",
  ],
};

const chipVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.04,
      type: "spring",
      stiffness: 100,
    },
  }),
};

export function Skills() {
  return (
    <section id="skills" className="py-20 px-6 md:px-12 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-12 flex items-center">
            <span className="w-12 h-1 bg-neon-blue mr-6 rounded-full"></span>
            Technical Expertise
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Core Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/10 blur-[50px] rounded-full -z-10 transition-transform duration-500 group-hover:scale-125"></div>
            <div>
              <h3 className="text-xl font-semibold mb-6 text-neon-blue flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neon-blue"></span>
                Core Languages
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.languages.map((skill, index) => (
                  <motion.span
                    custom={index}
                    variants={chipVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    key={skill}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-gray-300 hover:border-neon-blue/50 hover:text-white hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 2: DL Frameworks & Libraries */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/10 blur-[50px] rounded-full -z-10 transition-transform duration-500 group-hover:scale-125"></div>
            <div>
              <h3 className="text-xl font-semibold mb-6 text-neon-purple flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neon-purple"></span>
                DL Frameworks & Libraries
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.dlFrameworks.map((skill, index) => (
                  <motion.span
                    custom={index}
                    variants={chipVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    key={skill}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-gray-300 hover:border-neon-purple/50 hover:text-white hover:shadow-[0_0_15px_rgba(176,38,255,0.2)] transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 3: AI/ML Techniques */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 blur-[50px] rounded-full -z-10 transition-transform duration-500 group-hover:scale-125"></div>
            <div>
              <h3 className="text-xl font-semibold mb-6 text-pink-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                AI/ML Techniques
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.aiMlTechniques.map((skill, index) => (
                  <motion.span
                    custom={index}
                    variants={chipVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    key={skill}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-gray-300 hover:border-pink-500/50 hover:text-white hover:shadow-[0_0_15px_rgba(236,72,153,0.2)] transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 4: Tools & Platforms */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/10 blur-[50px] rounded-full -z-10 transition-transform duration-500 group-hover:scale-125"></div>
            <div>
              <h3 className="text-xl font-semibold mb-6 text-neon-blue flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neon-blue"></span>
                Tools & Platforms
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.toolsPlatforms.map((skill, index) => (
                  <motion.span
                    custom={index}
                    variants={chipVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    key={skill}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-gray-300 hover:border-neon-blue/50 hover:text-white hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

