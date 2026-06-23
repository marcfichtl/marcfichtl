import React from 'react';
import { ExternalLink, FolderGit2 } from 'lucide-react';

export default function About({ about, socials, ui }) {
  return (
    <section
      id="about"
      className="py-24 px-4 md:px-8 max-w-5xl mx-auto border-t border-zinc-900"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">{ui.title}</h2>
        <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        <div className="md:col-span-2 glass-card p-6 md:p-8 rounded-2xl flex flex-col justify-center">
          <h3 className="text-xl font-display font-semibold text-white mb-4">{ui.subtitle}</h3>
          <p className="text-zinc-400 leading-relaxed mb-6">
            {about}
          </p>
          <p className="text-zinc-400 leading-relaxed">
            {ui.text}
          </p>
        </div>

        <div className="glass-card p-6 md:p-8 rounded-2xl flex flex-col justify-between items-center text-center relative overflow-hidden group border border-white/5 hover:border-indigo-500/10 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-violet-500/5 pointer-events-none z-0"></div>
          <div className="absolute w-20 h-20 rounded-full bg-indigo-500/10 blur-xl group-hover:bg-indigo-500/15 transition-colors duration-500 pointer-events-none z-0"></div>

          <h3 className="text-xl font-display font-semibold text-white mb-6 relative z-10">{ui.connect}</h3>

          <div className="w-full flex-grow flex flex-col items-center justify-center py-6 relative z-10">
            <div className="p-4 rounded-full bg-zinc-900/80 border border-white/5 text-zinc-400 group-hover:text-white group-hover:border-indigo-500/30 transition-all duration-300 mb-4 shadow-lg shadow-black/40">
              <FolderGit2 className="w-10 h-10 text-indigo-400" />
            </div>
            <span className="text-zinc-400 text-xs font-mono group-hover:text-zinc-300 transition-colors">
              {socials.github ? socials.github.replace("https://", "") : ""}
            </span>
          </div>

          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className="w-full py-4 rounded-xl font-medium bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/25 hover:brightness-110 transition-all flex items-center justify-center gap-2 relative z-10"
          >
            <span>{ui.github_btn}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}