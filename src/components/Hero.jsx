import React, { useState, useEffect } from 'react';
import { Sparkles, Code2, FolderGit2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero({ name, titles, github, ui }) {
  const [typewriterText, setTypewriterText] = useState('');
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypewriterText(prev => prev.slice(0, -1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypewriterText(currentTitle.slice(0, typewriterText.length + 1));
      }, 100);
    }

    if (!isDeleting && typewriterText === currentTitle) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && typewriterText === '') {
      setIsDeleting(false);
      setTitleIndex(prev => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [typewriterText, isDeleting, titleIndex, titles]);

  return (
    <header
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 pt-20 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 text-indigo-400 text-xs font-semibold mb-6 tracking-wide uppercase"
        >
          <Sparkles className="w-3.5 h-3.5" /> {ui.badge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-display font-extrabold tracking-tight text-white mb-6 font-display"
        >
          {ui.greeting}{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            {name}
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-2xl font-mono text-zinc-400 h-10 mb-8 flex justify-center items-center"
        >
          <span>{typewriterText}</span>
          <span className="w-1 h-6 md:h-8 bg-indigo-500 ml-1.5 animate-pulse"></span>
        </motion.div>

        {/* Styled Avatar SVG Placeholder */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100, delay: 0.3 }}
          className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto mb-8 border-2 border-indigo-500/20 bg-gradient-to-tr from-indigo-900/60 to-zinc-950 p-1 flex items-center justify-center shadow-lg relative group overflow-hidden"
        >
          {/* Replace this div with <img src="/your-photo.png" alt="Avatar" className="w-full h-full object-cover rounded-full" /> */}
          <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center relative overflow-hidden">
            <Code2 className="w-12 h-12 md:w-16 md:h-16 text-indigo-400/30 group-hover:text-indigo-400/60 transition-colors" />
            <div className="absolute bottom-2 font-mono text-[9px] text-zinc-600 group-hover:text-indigo-400/40 transition-colors select-none">
              [avatar_placeholder]
            </div>
          </div>
          <div className="absolute inset-0 rounded-full bg-indigo-500/5 group-hover:bg-indigo-500/0 transition-colors pointer-events-none"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-medium bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:brightness-110 transition-all flex items-center justify-center gap-2"
            id="hero-contact-btn"
          >
            {ui.contact_me} <FolderGit2 className="w-4.5 h-4.5" />
          </a>
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-medium bg-zinc-900 text-zinc-100 border border-zinc-800 hover:bg-zinc-800 hover:border-zinc-700 transition-colors flex items-center justify-center gap-2"
            id="hero-projects-btn"
          >
            {ui.view_projects}
          </a>
        </motion.div>
      </div>
    </header>
  );
}
