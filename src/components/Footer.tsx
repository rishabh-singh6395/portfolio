"use client";

import { motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#040404] py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-center md:text-left">
          <a href="#" className="text-xl font-bold tracking-tighter mb-2 block">
            PORT<span className="text-[var(--primary)]">FOLIO</span>
          </a>
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Abhishek Sharma. All rights reserved.
          </p>
        </div>

        <motion.button
          suppressHydrationWarning
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors group"
        >
          <FaArrowUp className="group-hover:text-[var(--primary)] transition-colors" />
        </motion.button>
        
      </div>
    </footer>
  );
}
