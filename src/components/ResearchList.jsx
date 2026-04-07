import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RESEARCH } from '../constants/data';
import { FileText, Image, Award } from 'lucide-react';
import Modal from './Modal';

export default function ResearchList() {
  const [modalData, setModalData] = useState({
    isOpen: false,
    title: '',
    url: '',
  });

  const openModal = (title, url) => {
    setModalData({ isOpen: true, title, url });
  };

  const closeModal = () => {
    setModalData({ ...modalData, isOpen: false });
  };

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
    <section id="research" className="py-24 px-6 bg-[var(--background)] transition-colors duration-500">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-[var(--foreground)] mb-4 uppercase">
            Scientific <span className="text-gradient">Research</span>
          </h2>
          <p className="text-[var(--text-muted)] text-lg">Key academic achievements and evidence of my research and presentation skills during my university years.</p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-6"
        >
          {RESEARCH.map((item_data, i) => (
            <motion.div
              key={item_data.title}
              variants={item}
              whileHover={{ scale: 1.02, x: -10 }}
              className="group p-8 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl hover:border-amber-500/30 transition-all duration-300 hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.3)] hover:animate-hover-float"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-[var(--foreground)] group-hover:text-amber-400 transition-colors mb-4">
                    {item_data.title}
                  </h3>
                  <p className="text-[var(--text-muted)] leading-relaxed">
                    {item_data.description}
                  </p>
                </div>
                
                <div className="flex items-center gap-8">
                  <button 
                    onClick={() => openModal(`Document: ${item_data.title}`, item_data.pdfUrl)}
                    className="flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-orange-400 transition-colors group/link"
                  >
                    <FileText size={24} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">PDF</span>
                  </button>
                  <button 
                    onClick={() => openModal(`Poster: ${item_data.title}`, item_data.poster)}
                    className="flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-amber-400 transition-colors group/link"
                  >
                    <Image size={24} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">POSTER</span>
                  </button>
                  <button 
                    onClick={() => openModal(`Certificate: ${item_data.title}`, item_data.certificate)}
                    className="flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-orange-400 transition-colors group/link"
                  >
                    <Award size={24} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">CERT</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Modal 
        isOpen={modalData.isOpen}
        onClose={closeModal}
        title={modalData.title}
        contentUrl={modalData.url}
      />
    </section>
  );
}
