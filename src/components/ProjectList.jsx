import React from 'react';
import { motion } from 'motion/react';
import { PROJECTS } from '../constants/data';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

export default function ProjectList() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-[var(--foreground)] mb-4 uppercase">
            Software <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-[var(--text-muted)] text-lg">A curated list of technical architectures and implementations.</p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-6"
        >
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              variants={item}
              whileHover={{ scale: 1.02, x: 10 }}
              className="group relative p-8 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl hover:border-orange-500/30 transition-all duration-300 hover:shadow-[0_0_40px_-10px_rgba(249,115,22,0.3)] hover:animate-hover-float"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-[var(--foreground)] group-hover:text-orange-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[var(--text-muted)] leading-relaxed max-w-2xl">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] font-mono font-medium px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full border border-orange-500/20 uppercase tracking-tighter">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-[var(--text-muted)] hover:text-amber-400 transition-colors group/link"
                  >
                    <Github size={18} />
                    <span>GITHUB</span>
                    <ArrowRight size={14} className="opacity-0 group-hover/link:opacity-100 -translate-x-2 group-hover/link:translate-x-0 transition-all" />
                  </a>
                </div>
              </div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-orange-500/0 to-amber-500/0 group-hover:from-orange-500/5 group-hover:to-amber-500/5 transition-all duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
