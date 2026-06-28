"use client";

import { motion } from "framer-motion";

export default function About() {
  const stats = [
    { label: "CodeChef Rating", value: "500+" },
    { label: "LeetCode Problems", value: "36+" },
    { label: "CGPA (B.Tech)", value: "5.9" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">Me</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Computer Science Engineering Student passionate about problem-solving and software development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Glass Card Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-[2rem] p-8 md:p-12 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-[2rem]"></div>
            <h3 className="text-2xl font-bold mb-4">Summary</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Motivated and detail-oriented Computer Science Engineering student with 
              knowledge of Java, Web Development, and Database Management.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8">
              Skilled in developing responsive web applications and AI-based educational platforms 
              using React.js, Node.js, and MySQL. Passionate about problem-solving and software development.
            </p>

            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center p-4 glass rounded-xl border border-white/5">
                  <div className="text-2xl md:text-3xl font-bold text-[var(--primary)] mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Timeline Right */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="pl-8 border-l border-white/10 relative"
          >
            <div className="absolute top-0 bottom-0 left-[-1px] w-[2px] bg-gradient-to-b from-[var(--primary)] via-[var(--secondary)] to-transparent opacity-50"></div>
            
            <div className="space-y-12">
              {[
                { year: "2024 - Present", role: "B.Tech - Computer Science and Engineering", company: "G. L. Bajaj Group of Institutions, Mathura", desc: "CGPA: 5.9 / 10.0", image: "/college.jpg" },
                { year: "2022 - 2024", role: "Intermediate (Class XII)", company: "P.D.D.S.V.M", desc: "Percentage: 66.2%", image: "/school.avif" },
                { year: "2020 - 2022", role: "High School (Class X)", company: "P.D.D.S.V.M", desc: "Percentage: 82.3%", image: "/school.avif" }
              ].map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-[var(--primary)] shadow-[0_0_10px_var(--primary)]"></div>
                  <div className="text-[var(--secondary)] font-medium text-sm mb-1">{item.year}</div>
                  <h4 className="text-xl font-bold mb-1">{item.role}</h4>
                  <div className="text-gray-400 text-sm mb-2 flex items-center gap-3">
                    {item.image && <img src={item.image} alt="College" className="w-12 h-12 rounded-lg object-cover border border-white/10" />}
                    <span>{item.company}</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
