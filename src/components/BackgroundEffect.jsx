import React from 'react';
import { motion } from 'motion/react';

export default function BackgroundEffect() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[var(--background)] transition-colors duration-500">
      {/* Ink-Bleed Glow Blobs */}
      <motion.div 
        animate={{
          x: [0, 100, -50, 0],
          y: [0, 50, 100, 0],
          scale: [1, 1.1, 0.9, 1],
          rotate: [0, 120, 240, 360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-full opacity-[0.07] dark:opacity-10 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #fb923c 0%, transparent 70%)',
        }}
      />
      <motion.div 
        animate={{
          x: [0, -100, 50, 0],
          y: [0, 100, -50, 0],
          scale: [1, 0.9, 1.1, 1],
          rotate: [360, 240, 120, 0],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full opacity-[0.07] dark:opacity-10 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)',
        }}
      />
      <motion.div 
        animate={{
          x: [0, 50, -100, 0],
          y: [0, -50, 50, 0],
          scale: [1, 1.2, 0.8, 1],
          rotate: [0, -120, -240, -360],
        }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-[20%] right-[10%] w-[50%] h-[50%] rounded-full opacity-[0.07] dark:opacity-10 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #f97316 0%, transparent 70%)',
        }}
      />
      <motion.div 
        animate={{
          x: [0, -50, 100, 0],
          y: [0, 50, -100, 0],
          scale: [1, 0.8, 1.2, 1],
          rotate: [0, 180, 360, 540],
        }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-[20%] left-[10%] w-[40%] h-[40%] rounded-full opacity-[0.07] dark:opacity-10 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #fbbf24 0%, transparent 70%)',
        }}
      />
      
      {/* Subtle Grid */}
      <div 
        className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#fb923c 1px, transparent 1px), linear-gradient(90deg, #fb923c 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      {/* Floating Geometric Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => {
          const size = Math.random() * 20 + 10;
          const isPlus = Math.random() > 0.5;
          return (
            <motion.div
              key={i}
              animate={{
                y: [0, -50, 0],
                x: [0, 30, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 20 + Math.random() * 20,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * -20
              }}
              className="absolute opacity-10"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            >
              {isPlus ? (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="2">
                  <path d="M12 5V19M5 12H19" />
                </svg>
              ) : (
                <div 
                  className="rounded-full border border-amber-500" 
                  style={{ width: size / 2, height: size / 2 }} 
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
