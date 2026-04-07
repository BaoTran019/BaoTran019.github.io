import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, contentUrl }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-5xl max-h-[90vh] bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl overflow-hidden flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-[var(--card-border)]">
              <h3 className="text-xl font-medium text-[var(--foreground)]">{title}</h3>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-orange-500/10 text-orange-500 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-2 bg-[var(--background)]">
              {contentUrl.toLowerCase().endsWith('.pdf') ? (
                <iframe
                  src={contentUrl}
                  title={title}
                  className="w-full h-[75vh] rounded-xl border-none"
                />
              ) : (
                <img
                  src={contentUrl}
                  alt={title}
                  className="w-full h-auto rounded-xl"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
