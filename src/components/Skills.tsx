"use client";

import { motion } from "framer-motion";

export default function Skills() {
  const frontEndSkills = [
    { name: "React.js", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "Frontend-Backend Integration", level: 80 },
  ];

  const backEndSkills = [
    { name: "Java", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "MySQL", level: 85 },
    { name: "REST APIs", level: 90 },
    { name: "Prompt Engineering", level: 85 },
  ];

  // For the infinite marquee
  const techLogos = [
    "Java", "JavaScript", "React.js", "HTML", "CSS", "Node.js", 
    "MySQL", "REST APIs", "Prompt Engineering"
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-black/40 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A comprehensive toolkit that allows me to build scalable, high-performance 
            web applications from the ground up.
          </p>
        </motion.div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          
          {/* Frontend Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-[2rem] p-8 md:p-10"
          >
            <h3 className="text-2xl font-bold mb-8 text-[var(--primary)]">Frontend Development</h3>
            <div className="space-y-6">
              {frontEndSkills.map((skill, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span>{skill.name}</span>
                    <span className="text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.2 + (idx * 0.1), ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-[var(--primary)] to-blue-400 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Backend Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card rounded-[2rem] p-8 md:p-10"
          >
            <h3 className="text-2xl font-bold mb-8 text-[var(--secondary)]">Backend Development</h3>
            <div className="space-y-6">
              {backEndSkills.map((skill, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span>{skill.name}</span>
                    <span className="text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.4 + (idx * 0.1), ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-[var(--secondary)] to-purple-400 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Infinite Marquee */}
      <div className="w-full relative py-8 overflow-hidden bg-black/60 border-y border-white/5 flex items-center">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10"></div>
        
        <motion.div
          className="flex whitespace-nowrap gap-12"
          animate={{ x: [0, -1035] }}
          transition={{ ease: "linear", duration: 15, repeat: Infinity }}
        >
          {/* Double array for seamless loop */}
          {[...techLogos, ...techLogos, ...techLogos].map((tech, idx) => (
            <div 
              key={idx} 
              className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-white opacity-20 hover:opacity-100 transition-opacity duration-300"
              style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}
            >
              {tech}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
