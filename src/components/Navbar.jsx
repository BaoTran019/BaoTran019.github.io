import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NAV_LINKS } from '../constants/data';
import { cn } from '../lib/utils';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
      isScrolled || isMobileMenuOpen 
        ? "bg-white/[0.02] dark:bg-white/[0.02] backdrop-blur-xl border-b border-black/5 dark:border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.8)]" 
        : "bg-transparent border-b border-transparent"
    )}>
      <div className="max-w-6xl mx-auto flex items-center justify-center">
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-xs font-black uppercase tracking-[0.2em] text-[var(--text-muted)] hover:text-orange-400 transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-400 to-amber-500 group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-white/10 transition-colors text-gray-500 hover:text-orange-400"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-4 md:hidden relative z-50">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-white/10 transition-colors text-[var(--foreground)] hover:text-orange-400"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button 
            className="p-2 text-[var(--foreground)] hover:text-orange-400 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
            >
              {/* Background Panels for Grid Effect */}
              <div className="absolute inset-0 flex">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    exit={{ scaleY: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      ease: [0.19, 1, 0.22, 1],
                      delay: i * 0.05 
                    }}
                    className="flex-1 bg-[var(--background)] border-r border-[var(--card-border)] origin-top"
                  />
                ))}
              </div>

              {/* Subtle Grid Pattern */}
              <div 
                className="absolute inset-0 opacity-[0.01] dark:opacity-[0.02] pointer-events-none"
                style={{
                  backgroundImage: `linear-gradient(#888 1px, transparent 1px), linear-gradient(90deg, #888 1px, transparent 1px)`,
                  backgroundSize: '40px 40px'
                }}
              />

              {/* Menu Content */}
              <div className="relative z-50 h-full flex flex-col items-center justify-center gap-12 pt-20">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="group"
                  >
                    <a
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-baseline gap-4"
                    >
                      <span className="text-orange-500 font-mono text-[10px] tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">
                        0{i + 1}.
                      </span>
                      <span className="text-xl md:text-2xl font-black uppercase tracking-[0.2em] text-[var(--text-muted)] hover:text-[var(--foreground)] transition-all duration-300 group-hover:tracking-[0.3em]">
                        {link.name}
                      </span>
                    </a>
                  </motion.div>
                ))}

                {/* Decorative Bottom Line */}
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100px' }}
                  exit={{ width: 0 }}
                  className="h-[1px] bg-orange-500/30 mt-8"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
