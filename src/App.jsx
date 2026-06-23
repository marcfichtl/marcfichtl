import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { PORTFOLIO_DATA_EN } from './data/en';
import { PORTFOLIO_DATA_DE } from './data/de';

export default function App() {
  const [lang, setLang] = useState('en');
  const [activeSection, setActiveSection] = useState('hero');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const data = lang === 'en' ? PORTFOLIO_DATA_EN : PORTFOLIO_DATA_DE;
  const sections = ['hero', 'about', 'journey', 'projects', 'skills', 'contact'];

  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-indigo-500/30 selection:text-white overflow-x-hidden">
      {/* Background radial highlights */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] blur-glow-indigo pointer-events-none rounded-full"></div>
      <div className="absolute top-[40vh] right-1/4 w-[450px] h-[450px] blur-glow-violet pointer-events-none rounded-full"></div>
      <div className="absolute bottom-40 left-1/3 w-[600px] h-[600px] blur-glow-indigo pointer-events-none rounded-full"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none"></div>

      <Navbar
        name={data.name}
        activeSection={activeSection}
        sections={sections}
        lang={lang}
        setLang={setLang}
        ui={data.ui}
      />

      <main>
        <Hero
          name={data.name}
          titles={data.titles}
          github={data.socials.github}
          ui={data.ui.hero}
        />

        <About
          about={data.about}
          socials={data.socials}
          ui={data.ui.about}
        />

        <Timeline
          experience={data.experience}
          education={data.education}
          ui={data.ui.timeline}
        />

        <Projects
          projects={data.projects}
          ui={data.ui.projects}
        />

        <Skills
          skills={data.skills}
          ui={data.ui.skills}
        />

        <Contact
          github={data.socials.github}
          ui={data.ui.contact}
        />
      </main>

      <Footer
        name={data.name}
        socials={data.socials}
        ui={data.ui.footer}
      />

      {/* Floating Back-to-Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-50 p-3.5 rounded-full bg-indigo-600 text-white border border-indigo-500/30 hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 transition-all hover:scale-110 active:scale-95"
            aria-label="Back to Top"
            id="back-to-top-btn"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}