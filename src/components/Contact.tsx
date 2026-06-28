"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-black/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Whether you have a question, a project proposal, or just want to say hi, 
            I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center space-y-8"
          >
            <div className="flex items-center gap-4 group">
              <div className="w-14 h-14 rounded-full glass flex items-center justify-center text-[var(--primary)] group-hover:scale-110 transition-transform duration-300 border border-white/5">
                <FaEnvelope className="text-xl" />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Email</h4>
                <a href="mailto:sharmaabhishek8710@gmail.com" className="text-lg font-medium hover:text-[var(--primary)] transition-colors break-all">sharmaabhishek8710@gmail.com</a>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-14 h-14 rounded-full glass flex items-center justify-center text-[var(--secondary)] group-hover:scale-110 transition-transform duration-300 border border-white/5">
                <FaPhoneAlt className="text-xl" />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Phone</h4>
                <p className="text-xl font-medium">+91-7417059637</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-14 h-14 rounded-full glass flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                <FaMapMarkerAlt className="text-xl" />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Location</h4>
                <p className="text-lg font-medium">Vrindavan, Uttar Pradesh, India</p>
              </div>
            </div>

            <div className="pt-8 flex gap-4">
              {[
                { icon: FaGithub, href: "https://github.com/abhishek-cmd-sharma" },
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/abhishek-sharma-aa2b47328" },
                { icon: SiLeetcode, href: "https://leetcode.com/u/sharmaabhishek123/" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all border border-white/5 group relative"
                >
                  {/* Glow */}
                  <div className="absolute inset-0 rounded-full bg-[var(--primary)] opacity-0 group-hover:opacity-20 blur-md transition-opacity"></div>
                  <social.icon className="text-xl relative z-10" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card rounded-[2rem] p-8"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative group">
                  <input 
                    suppressHydrationWarning
                    type="text" 
                    id="name" 
                    placeholder="Your Name" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--primary)] transition-colors text-white placeholder-gray-500 peer"
                  />
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--primary)] transition-all duration-300 peer-focus:w-full"></div>
                </div>
                <div className="relative group">
                  <input 
                    suppressHydrationWarning
                    type="email" 
                    id="email" 
                    placeholder="Your Email" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--secondary)] transition-colors text-white placeholder-gray-500 peer"
                  />
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--secondary)] transition-all duration-300 peer-focus:w-full"></div>
                </div>
              </div>
              
              <div className="relative group">
                <input 
                  suppressHydrationWarning
                  type="text" 
                  id="subject" 
                  placeholder="Subject" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--primary)] transition-colors text-white placeholder-gray-500 peer"
                />
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--primary)] transition-all duration-300 peer-focus:w-full"></div>
              </div>

              <div className="relative group">
                <textarea 
                  suppressHydrationWarning
                  id="message" 
                  rows={5} 
                  placeholder="Your Message" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--secondary)] transition-colors text-white placeholder-gray-500 resize-none peer"
                ></textarea>
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--secondary)] transition-all duration-300 peer-focus:w-full rounded-b-xl"></div>
              </div>

              <button suppressHydrationWarning className="w-full py-4 rounded-xl bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] font-bold tracking-wide hover:opacity-90 transition-opacity hover:scale-[1.02] transform duration-300 glow-border">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
