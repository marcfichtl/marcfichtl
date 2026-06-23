import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ name, activeSection, sections, lang, setLang, ui }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e, section) => {
    e.preventDefault();

    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
      setTimeout(() => {
        if (section === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const target = document.getElementById(section);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 300);
    } else {
      if (section === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const target = document.getElementById(section);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="text-white font-display text-xl font-bold tracking-tight flex items-center gap-2 hover:opacity-90 transition-opacity font-display"
          id="nav-logo"
        >
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            {name}
          </span>
        </a>

        {/* Desktop Nav Items (excluding 'hero') and Language Switcher */}
        <div className="hidden md:flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            {sections.filter(s => s !== 'hero').map((section) => (
              <a
                key={section}
                href={`#${section}`}
                onClick={(e) => handleLinkClick(e, section)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 capitalize ${activeSection === section
                  ? 'text-white bg-indigo-500/10 border border-indigo-500/20'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5 border border-transparent'
                  }`}
                id={`nav-link-${section}`}
              >
                {ui.nav[section] || section}
              </a>
            ))}
          </div>

          {/* Language Switcher Pill */}
          <div className="flex items-center border border-zinc-800 bg-zinc-950/40 rounded-full p-1 select-none">
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${lang === 'en'
                ? 'bg-indigo-600/20 border border-indigo-500/30 text-white'
                : 'border border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('de')}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${lang === 'de'
                ? 'bg-indigo-600/20 border border-indigo-500/30 text-white'
                : 'border border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
            >
              DE
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-white rounded-lg focus:outline-none"
          aria-label="Toggle Menu"
          id="mobile-menu-btn"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-zinc-800/80 bg-zinc-950/95 backdrop-blur-xl px-4 py-4"
          >
            <div className="flex flex-col space-y-2">
              {sections.filter(s => s !== 'hero').map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  onClick={(e) => handleLinkClick(e, section)}
                  className={`py-3 px-4 rounded-lg text-left text-sm font-medium capitalize transition-colors ${activeSection === section
                    ? 'text-white bg-indigo-600/20 border-l-2 border-indigo-500'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
                    }`}
                >
                  {ui.nav[section] || section}
                </a>
              ))}

              {/* Mobile Language Switcher */}
              <div className="flex items-center justify-between pt-4 mt-2 border-t border-zinc-900">
                <span className="text-xs text-zinc-500 font-semibold uppercase tracking-wider pl-4">Language / Sprache</span>
                <div className="flex items-center border border-zinc-800 bg-zinc-950/40 rounded-full p-1 select-none">
                  <button
                    onClick={() => setLang('en')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${lang === 'en'
                      ? 'bg-indigo-600/20 border border-indigo-500/30 text-white'
                      : 'border border-transparent text-zinc-500 hover:text-zinc-300'
                      }`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => setLang('de')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${lang === 'de'
                      ? 'bg-indigo-600/20 border border-indigo-500/30 text-white'
                      : 'border border-transparent text-zinc-500 hover:text-zinc-300'
                      }`}
                  >
                    DE
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
