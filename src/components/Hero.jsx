import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants/data';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 pt-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-400 font-mono text-xs tracking-widest uppercase mb-8 border border-orange-500/20">
            Eager to learn & contribute
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-[var(--foreground)] leading-[0.9] mb-8 uppercase">
            Hi, I'm <span className="text-gradient">{PERSONAL_INFO.name}</span>.
            <br />
            <span className="text-4xl md:text-6xl lg:text-7xl block mt-4 text-[var(--text-muted)]">
              {PERSONAL_INFO.role}.
            </span>
          </h1>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a 
              href="#projects"
              className="group relative px-10 py-5 bg-gradient-vibrant text-white rounded-2xl font-bold text-lg transition-all duration-300 flex items-center gap-2 overflow-hidden shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_40px_rgba(249,115,22,0.5)] hover:-translate-y-1"
            >
              <span className="relative z-10">View Projects</span>
              <ArrowRight size={22} className="relative z-10 group-hover:translate-x-2 transition-transform" />
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a 
              href="#contact"
              className="px-10 py-5 border-2 border-orange-500/30 hover:border-amber-500/60 text-orange-400 rounded-2xl font-bold text-lg transition-all duration-300 hover:bg-orange-500/5 hover:-translate-y-1"
            >
              Get in touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
