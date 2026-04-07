import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, SKILLS } from '../constants/data';
import { ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[var(--background)] transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid md:grid-cols-[1fr_2fr] gap-16 items-start"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-[var(--foreground)] mb-6 uppercase">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-20 h-2 bg-gradient-vibrant rounded-full" />
          </div>
          
          <div className="space-y-10">
            <p className="text-[var(--text-muted)] text-xl leading-relaxed font-bold">
              {PERSONAL_INFO.about}
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl hover:border-orange-500/20 transition-all duration-500 group">
                <h4 className="text-orange-500 text-[12px] font-black uppercase tracking-[0.4em] mb-8 flex items-center gap-2 drop-shadow-[0_0_8px_rgba(249,115,22,0.4)]">
                  <span className="w-6 h-[1px] bg-orange-500/50" />
                  01. QUICK_INFO
                </h4>
                
                <div className="space-y-8">
                  <div className="relative pl-6 border-l border-orange-500/20">
                    <div className="absolute top-0 left-[-1px] w-[1px] h-4 bg-orange-500" />
                    <p className="text-orange-400 text-[10px] uppercase tracking-widest mb-1">Education</p>
                    <p className="text-[var(--foreground)] text-sm font-black">2022 — NOW</p>
                    <p className="text-[var(--text-muted)] text-xs font-bold mt-1">SaiGon University</p>
                    <p className="text-[var(--text-muted)] text-xs font-bold mt-0.5">GPA: {PERSONAL_INFO.gpa}</p>
                  </div>

                  <div className="relative pl-6 border-l border-orange-500/20">
                    <div className="absolute top-0 left-[-1px] w-[1px] h-4 bg-orange-500" />
                    <p className="text-orange-400 text-[10px] uppercase tracking-widest mb-1">Connect</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500 text-[10px] uppercase">Mail:</span>
                        <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[var(--foreground)] hover:text-orange-400 transition-colors text-xs font-bold underline decoration-orange-500/20 underline-offset-4">
                          {PERSONAL_INFO.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500 text-[10px] uppercase">Git:</span>
                        <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] hover:text-orange-400 transition-colors text-xs font-bold underline decoration-orange-500/20 underline-offset-4">
                          {PERSONAL_INFO.github.replace('https://', '')}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl hover:border-amber-500/20 transition-all duration-500 group">
                <h4 className="text-amber-500 text-[12px] font-black uppercase tracking-[0.4em] mb-8 flex items-center gap-2 drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]">
                  <span className="w-6 h-[1px] bg-amber-500/50" />
                  02. TECH_STACK
                </h4>
                
                <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                  {SKILLS.techStack.map((skill, i) => (
                    <div key={skill} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-amber-500" />
                      <span className="text-[11px] font-black text-[var(--foreground)] uppercase tracking-tight">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
