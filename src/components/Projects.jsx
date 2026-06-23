import React, { useState } from 'react';
import { ExternalLink, Code2, FolderGit2 } from 'lucide-react';

function ProjectImage({ src, alt, title }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-indigo-950/20 text-zinc-500 text-xs font-mono p-4 text-center relative">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
        <Code2 className="w-8 h-8 text-indigo-500/20 mb-2 z-10" />
        <span className="font-semibold text-zinc-400 z-10 text-[11px] truncate max-w-full">{title}</span>
        <span className="text-[9px] text-zinc-600 mt-0.5 z-10">
          [placeholder: {src ? src.split('/').pop() : 'image.png'}]
        </span>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative flex items-center justify-center p-6 overflow-hidden select-none">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-violet-500/5 pointer-events-none z-0"></div>
      <div className="absolute w-28 h-28 rounded-full bg-indigo-500/10 blur-xl group-hover:bg-indigo-500/15 transition-colors duration-500 pointer-events-none z-0"></div>

      <img
        src={src}
        alt={alt}
        className="relative max-w-full max-h-full object-contain rounded-lg z-10 drop-shadow-[0_6px_16px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out group-hover:scale-105 group-hover:drop-shadow-[0_8px_20px_rgba(0,0,0,0.6)]"
        style={{
          maskImage: 'radial-gradient(ellipse 95% 95% at center, black 65%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 95% 95% at center, black 65%, transparent 100%)'
        }}
        onError={() => setHasError(true)}
      />
    </div>
  );
}

export default function Projects({ projects, ui }) {
  return (
    <section
      id="projects"
      className="py-24 px-4 md:px-8 max-w-6xl mx-auto border-t border-zinc-900"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">{ui.title}</h2>
        <p className="text-zinc-400 max-w-lg mx-auto">{ui.subtitle}</p>
        <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full mt-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((project, index) => (
          <article
            key={index}
            className="glass-card rounded-2xl overflow-hidden flex flex-col h-full group transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1"
          >
            <div className="h-48 overflow-hidden bg-zinc-950/30 relative flex items-center justify-center select-none">
              <ProjectImage
                src={project.image}
                alt={project.title}
                title={project.title}
              />
            </div>

            {/* Card Body */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map((tag, tIndex) => (
                  <span
                    key={tIndex}
                    className="px-2.5 py-0.5 rounded-full bg-zinc-900 border border-white/5 text-zinc-400 text-xs font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Project Links (Conditionally shown if at least one exists) */}
              {(project.github || project.website) && (
                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-zinc-900">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors"
                    >
                      <FolderGit2 className="w-4 h-4" /> {ui.code}
                    </a>
                  )}
                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors ml-auto"
                    >
                      {ui.website} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
