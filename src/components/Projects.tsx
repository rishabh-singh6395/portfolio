"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "EduMind AI",
    category: "AI Platform",
    description: "AI-Powered Adaptive Learning Platform that analyzes student understanding in real time and provides personalized explanations.",
    tech: ["React", "Node.js", "REST APIs", "Prompt Engineering"],
    link: "#",
    github: "#"
  },
  {
    title: "EduQuest",
    category: "Educational Gaming",
    description: "Offline Educational Gaming Platform featuring puzzle games, interactive learning activities, and teacher analytics features.",
    tech: ["Frontend", "Backend", "Analytics"],
    link: "#",
    github: "#"
  },
  {
    title: "SmartStock",
    category: "Inventory System",
    description: "Inventory management system focused on tracking product expiry, shop-to-shop connectivity for product transfers, and a customer marketplace.",
    tech: ["Web Technologies", "Inventory Management", "Marketplace"],
    link: "#",
    github: "https://github.com/abhishek-cmd-sharma/smartstock"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A selection of my best work, demonstrating my focus on high performance, 
            premium aesthetics, and exceptional user experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card rounded-[2rem] overflow-hidden group relative"
            >
              {/* Project Image Placeholder */}
              <div className="relative h-64 w-full bg-gray-900 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent z-10"></div>
                
                {/* Simulated Image */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-700 font-bold text-2xl group-hover:scale-110 transition-transform duration-700">
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-black relative">
                     {/* Decorative abstract shape for image replacement */}
                     <div className={`absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-50 ${idx % 2 === 0 ? 'bg-[var(--primary)]' : 'bg-[var(--secondary)]'}`}></div>
                  </div>
                </div>

                {/* Tags overlay */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md border border-white/20">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-8 relative">
                {/* Glow Effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)] to-[var(--secondary)] opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
                
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[var(--primary)] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-medium text-gray-300 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a href={project.link} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
                    <span>Live Demo</span>
                    <FaExternalLinkAlt className="text-sm" />
                  </a>
                  <a href={project.github} className="w-12 h-12 flex items-center justify-center rounded-full glass hover:bg-white/10 transition-colors border border-white/20">
                    <FaGithub className="text-xl" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center">
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/abhishek-cmd-sharma" 
            target="_blank"
            className="px-8 py-3 rounded-full glass font-semibold border border-white/10 hover:border-white/30 transition-all flex items-center gap-2"
          >
            View More on GitHub <FaExternalLinkAlt className="text-sm" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
