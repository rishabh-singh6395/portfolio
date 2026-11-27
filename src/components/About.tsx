"use client";

import { motion } from "framer-motion";

export default function About() {
  const stats = [
    { label: "DSA Problems Solved", value: "400+" },
    { label: "Campus Ambassador", value: "GFG" },
    { label: "B.Tech Graduation", value: "2028" },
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
            A Computer Science student building practical, user-friendly web applications and growing as a full-stack developer.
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
              I&apos;m pursuing a B.Tech in Computer Science and Engineering,
              specializing in Artificial Intelligence and Machine Learning. I
              enjoy turning ideas into practical web applications and solving
              real-world problems through technology.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8">
              I work with JavaScript, Node.js, Express.js, MongoDB, and SQL to
              build responsive interfaces and dependable backend systems. I&apos;m
              a continuous learner who enjoys experimenting with technology,
              collaborating with teams, and bringing ideas to life through code.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center p-4 glass rounded-xl border border-white/5">
                  <div className="text-2xl md:text-3xl font-bold text-[var(--primary)] mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
            <p className="text-gray-400 mt-6 leading-relaxed">
              I&apos;m a GeeksforGeeks Campus Ambassador and have participated
              in multiple hackathons, collaborating on practical, team-built
              solutions. I&apos;ve also solved 400+ Data Structures and
              Algorithms problems.
            </p>
            <p className="text-gray-400 mt-4 leading-relaxed">
              I&apos;m seeking full-stack, MERN, frontend, or backend
              development internships. I&apos;m open to remote, hybrid, and
              on-site roles across India, and to entry-level opportunities
              after graduation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            id="education"
            className="space-y-8"
          >
            <div className="glass-card rounded-[2rem] p-8">
              <p className="text-[var(--secondary)] font-medium text-sm mb-2">
                2024 - 2028 · Currently pursuing
              </p>
              <h3 className="text-2xl font-bold mb-2">
                B.Tech, Computer Science &amp; Engineering
              </h3>
              <p className="text-gray-300 mb-4">
                Artificial Intelligence &amp; Machine Learning
              </p>
              <p className="text-gray-400 leading-relaxed">
                GL Bajaj Group of Institutions, Mathura, Uttar Pradesh.
                Relevant coursework includes Data Structures &amp; Algorithms,
                Object-Oriented Programming, DBMS, Operating Systems, Computer
                Networks, AI, Machine Learning, and Web Development.
              </p>
            </div>

            <div className="glass-card rounded-[2rem] p-8">
              <h3 className="text-2xl font-bold mb-5">Certifications</h3>
              <ul className="space-y-4 text-gray-300">
                <li>
                  <span className="font-semibold text-white">
                    Delta 6.0 — Full Stack Web Development
                  </span>
                  <span className="block text-sm text-gray-400">
                    Apna College
                  </span>
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Node.js Course
                  </span>
                  <span className="block text-sm text-gray-400">Scaler</span>
                </li>
                <li>
                  <span className="font-semibold text-white">SQL Course</span>
                  <span className="block text-sm text-gray-400">Scaler</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
