import React from 'react';
import { useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProjectList from './components/ProjectList';
import ResearchList from './components/ResearchList';
import Contact from './components/Contact';
import BackgroundEffect from './components/BackgroundEffect';

export default function App() {
  const { theme } = useTheme();
  return (
    <div className="min-h-screen selection:bg-emerald-500/30 selection:text-emerald-200 scroll-smooth">
      <BackgroundEffect />
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <ProjectList />
        <ResearchList />
        <Contact />
      </main>

      {/* Custom Scrollbar Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: ${theme === 'dark' ? '#1a1a1a' : '#e5e5e5'};
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #f97316;
        }
      `}} />
    </div>
  );
}
