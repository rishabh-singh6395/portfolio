"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const titles = [
  "Full-Stack Web Developer",
  "Web Developer Intern Candidate",
  "Computer Science Student (AI & ML)",
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-[var(--primary)] rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[25rem] h-[25rem] bg-[var(--secondary)] rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <div className="space-y-2">
            <h2 className="text-[var(--primary)] font-medium tracking-wider uppercase text-sm md:text-base">
              Turning problems into products, one line of code at a time.
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Hi, I&apos;m <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">
                Rishabh Singh
              </span>
            </h1>
          </div>

          <div className="min-h-[72px] text-2xl md:text-3xl font-light text-gray-300 flex items-center">
            <motion.span
              key={titleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block font-semibold text-white"
            >
              {titles[titleIndex]}
            </motion.span>
            <span className="animate-pulse ml-1">|</span>
          </div>

          <p className="text-gray-400 max-w-lg text-lg leading-relaxed">
            I&apos;m a Computer Science student specializing in AI and Machine
            Learning, focused on building responsive web experiences and
            reliable backend systems with JavaScript, Node.js, Express, and
            MongoDB.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform duration-300 glow-border"
            >
              Let&apos;s Connect
            </a>
            <a
              href="https://drive.google.com/file/d/1u2YA6EDDZROrXpDogclA3_Jmb1GK9QqZ/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3.5 rounded-full glass font-semibold hover:bg-white/10 hover:scale-105 transition-all duration-300 border border-white/20"
            >
              View Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, type: "spring" }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px]">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-[var(--primary)] to-[var(--secondary)] animate-pulse p-[2px] blur-sm"></div>
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-[var(--primary)] to-[var(--secondary)] p-[2px]">
              <div
                className="w-full h-full bg-[#080808] rounded-[2rem] overflow-hidden relative"
              >
                <Image
                  src="/profile.jpg"
                  alt="Rishabh Singh"
                  fill
                  sizes="(max-width: 768px) 300px, 400px"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass-card p-4 rounded-xl shadow-xl border border-white/10"
            >
              <div className="w-8 h-8 rounded-full bg-[var(--primary)] opacity-80 blur-md absolute inset-0 m-auto"></div>
              <span className="relative z-10 text-xl font-bold">400+</span>
              <p className="text-xs text-gray-400 relative z-10">DSA Problems</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-6 -left-6 glass-card p-4 rounded-xl shadow-xl border border-white/10"
            >
              <div className="w-8 h-8 rounded-full bg-[var(--secondary)] opacity-80 blur-md absolute inset-0 m-auto"></div>
              <span className="relative z-10 text-xl font-bold">Open</span>
              <p className="text-xs text-gray-400 relative z-10">
                To Internship Roles
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
