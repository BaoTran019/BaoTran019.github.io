import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants/data';
import { Mail, Github } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Contact() {
  const social = [
    { icon: Github, href: PERSONAL_INFO.github, label: 'GitHub', color: 'hover:text-orange-400' },
    { icon: Mail, href: `mailto:${PERSONAL_INFO.email}`, label: 'Gmail', color: 'hover:text-amber-400' },
  ];

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-7xl font-black text-[var(--foreground)] mb-8 uppercase leading-none">
            Let's build <br />
            <span className="text-gradient">something epic</span>.
          </h2>
          <p className="text-[var(--text-muted)] text-xl max-w-xl mx-auto mb-16 font-medium">
            Whether you have a question about microservices or want to discuss quantum neural networks, my inbox is always open.
          </p>
          
          <a 
            href={`mailto:${PERSONAL_INFO.email}`}
            className="group relative inline-flex items-center gap-4 px-12 py-6 bg-gradient-vibrant text-white rounded-3xl font-black text-xl transition-all duration-300 shadow-[0_0_30px_rgba(249,115,22,0.3)] hover:shadow-[0_0_60px_rgba(249,115,22,0.5)] hover:-translate-y-2 overflow-hidden"
          >
            <span className="relative z-10">SAY HELLO</span>
            <Mail size={28} className="relative z-10 group-hover:rotate-12 transition-transform" />
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          <div className="mt-24 flex justify-center gap-6">
            {social.map((item, i) => (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "p-5 rounded-3xl bg-[var(--card-bg)] border border-[var(--card-border)] text-[var(--text-muted)] transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/30",
                  item.color
                )}
                aria-label={item.label}
              >
                <item.icon size={28} />
              </a>
            ))}
          </div>
          
          <p className="mt-24 text-[var(--text-muted)] text-xs font-black uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Built for the future.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
