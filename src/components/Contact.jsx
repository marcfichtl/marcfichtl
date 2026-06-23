import { FolderGit2 } from 'lucide-react';

export default function Contact({ github, ui }) {
  return (
    <section
      id="contact"
      className="py-24 px-4 md:px-8 max-w-2xl mx-auto border-t border-zinc-900"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">{ui.title}</h2>
        <p className="text-zinc-400 max-w-lg mx-auto">{ui.subtitle}</p>
        <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full mt-4"></div>
      </div>

      <div className="glass-card p-8 md:p-12 rounded-2xl text-center space-y-8 relative overflow-hidden group border border-white/5 hover:border-indigo-500/10 transition-all duration-300">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-indigo-500/5 blur-3xl pointer-events-none rounded-full"></div>

        <div className="space-y-4 relative z-10">
          <h3 className="text-2xl font-display font-bold text-white">{ui.discuss_title}</h3>
          <p className="text-zinc-400 leading-relaxed max-w-md mx-auto">
            {ui.discuss_text}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4 border-t border-zinc-800/40 relative z-10">
          <div className="text-center sm:text-left">
            <span className="text-xs text-zinc-500 font-semibold block uppercase tracking-wider mb-1">{ui.github_label}</span>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="text-lg md:text-xl text-white hover:text-indigo-400 transition-colors font-semibold font-mono"
            >
              {github ? github.replace("https://", "") : ""}
            </a>
          </div>

          <div className="hidden sm:block w-px h-10 bg-zinc-800/60"></div>

          <div className="text-center sm:text-left">
            <span className="text-xs text-zinc-500 font-semibold block uppercase tracking-wider mb-1">{ui.location_label}</span>
            <span className="text-lg md:text-xl text-white font-semibold">
              {ui.location_value}
            </span>
          </div>
        </div>

        <div className="pt-6 relative z-10">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-medium bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:brightness-110 transition-all"
            id="contact-github-btn"
          >
            {ui.send_btn} <FolderGit2 className="w-4.5 h-4.5" />
          </a>
        </div>
      </div>
    </section>
  );
}