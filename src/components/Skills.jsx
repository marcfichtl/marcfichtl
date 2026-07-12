import React from 'react';
import {
  Atom,
  Wind,
  Code2,
  Smartphone,
  Layers,
  Gamepad2,
  Terminal,
  Database,
  PenTool,
  GitBranch,
  Bot,
  Cpu,
  Hash,
  Braces,
  FileCode,
  Paintbrush
} from 'lucide-react';

const SKILL_THEMES = {
  "React / Next.js": {
    Icon: Atom,
    iconColor: "text-cyan-400",
    hoverBorder: "group-hover:border-cyan-500/25",
    hoverGlow: "group-hover:shadow-cyan-500/10",
    bgGlow: "bg-cyan-500/10",
    radialColor: "rgba(6,182,212,0.04)"
  },
  "Tailwind CSS": {
    Icon: Wind,
    iconColor: "text-sky-400",
    hoverBorder: "group-hover:border-sky-500/25",
    hoverGlow: "group-hover:shadow-sky-500/10",
    bgGlow: "bg-sky-500/10",
    radialColor: "rgba(14,165,233,0.04)"
  },
  "HTML": {
    Icon: FileCode,
    iconColor: "text-orange-500",
    hoverBorder: "group-hover:border-orange-500/25",
    hoverGlow: "group-hover:shadow-orange-500/10",
    bgGlow: "bg-orange-500/10",
    radialColor: "rgba(249,115,22,0.04)"
  },
  "CSS": {
    Icon: Paintbrush,
    iconColor: "text-blue-500",
    hoverBorder: "group-hover:border-blue-500/25",
    hoverGlow: "group-hover:shadow-blue-500/10",
    bgGlow: "bg-blue-500/10",
    radialColor: "rgba(59,130,246,0.04)"
  },
  "JavaScript": {
    Icon: Braces,
    iconColor: "text-yellow-400",
    hoverBorder: "group-hover:border-yellow-500/25",
    hoverGlow: "group-hover:shadow-yellow-500/10",
    bgGlow: "bg-yellow-500/10",
    radialColor: "rgba(234,179,8,0.04)"
  },
  "Kotlin": {
    Icon: Code2,
    iconColor: "text-indigo-400",
    hoverBorder: "group-hover:border-indigo-500/25",
    hoverGlow: "group-hover:shadow-indigo-500/10",
    bgGlow: "bg-indigo-500/10",
    radialColor: "rgba(99,102,241,0.04)"
  },
  "Android SDK": {
    Icon: Smartphone,
    iconColor: "text-emerald-400",
    hoverBorder: "group-hover:border-emerald-500/25",
    hoverGlow: "group-hover:shadow-emerald-500/10",
    bgGlow: "bg-emerald-500/10",
    radialColor: "rgba(16,185,129,0.04)"
  },
  "Jetpack Compose": {
    Icon: Layers,
    iconColor: "text-blue-400",
    hoverBorder: "group-hover:border-blue-500/25",
    hoverGlow: "group-hover:shadow-blue-500/10",
    bgGlow: "bg-blue-500/10",
    radialColor: "rgba(59,130,246,0.04)"
  },
  "Unity": {
    Icon: Gamepad2,
    iconColor: "text-rose-400",
    hoverBorder: "group-hover:border-rose-500/25",
    hoverGlow: "group-hover:shadow-rose-500/10",
    bgGlow: "bg-rose-500/10",
    radialColor: "rgba(244,63,94,0.04)"
  },
  "C#": {
    Icon: Hash,
    iconColor: "text-violet-400",
    hoverBorder: "group-hover:border-violet-500/25",
    hoverGlow: "group-hover:shadow-violet-500/10",
    bgGlow: "bg-violet-500/10",
    radialColor: "rgba(139,92,246,0.04)"
  },
  "Room DB / SQL": {
    Icon: Database,
    iconColor: "text-amber-400",
    hoverBorder: "group-hover:border-amber-500/25",
    hoverGlow: "group-hover:shadow-amber-500/10",
    bgGlow: "bg-amber-500/10",
    radialColor: "rgba(245,158,11,0.04)"
  },
  "UI/UX Design & Figma": {
    Icon: PenTool,
    iconColor: "text-pink-400",
    hoverBorder: "group-hover:border-pink-500/25",
    hoverGlow: "group-hover:shadow-pink-500/10",
    bgGlow: "bg-pink-500/10",
    radialColor: "rgba(236,72,153,0.04)"
  },
  "Git & GitHub": {
    Icon: GitBranch,
    iconColor: "text-orange-400",
    hoverBorder: "group-hover:border-orange-500/25",
    hoverGlow: "group-hover:shadow-orange-500/10",
    bgGlow: "bg-orange-500/10",
    radialColor: "rgba(249,115,22,0.04)"
  },
  "AI / Agents": {
    Icon: Bot,
    iconColor: "text-purple-400",
    hoverBorder: "group-hover:border-purple-500/25",
    hoverGlow: "group-hover:shadow-purple-500/10",
    bgGlow: "bg-purple-500/10",
    radialColor: "rgba(168,85,247,0.04)"
  },
  "Linux": {
    Icon: Terminal,
    iconColor: "text-gray-400",
    hoverBorder: "group-hover:border-gray-500/25",
    hoverGlow: "group-hover:shadow-gray-500/10",
    bgGlow: "bg-gray-500/10",
    radialColor: "rgba(168,85,247,0.04)"
  }
};

export default function Skills({ skills, ui }) {
  return (
    <section
      id="skills"
      className="py-24 px-4 md:px-8 max-w-5xl mx-auto border-t border-zinc-900"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">{ui.title}</h2>
        <p className="text-zinc-400 max-w-lg mx-auto">{ui.subtitle}</p>
        <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full mt-4"></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {skills.map((skill, index) => {
          const theme = SKILL_THEMES[skill.name] || {
            Icon: Cpu,
            iconColor: "text-zinc-400",
            hoverBorder: "group-hover:border-zinc-500/20",
            hoverGlow: "group-hover:shadow-zinc-500/5",
            bgGlow: "bg-zinc-500/5",
            radialColor: "rgba(255,255,255,0.01)"
          };
          const IconComponent = theme.Icon;

          return (
            <div
              key={index}
              className={`glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center select-none transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group relative overflow-hidden ${theme.hoverBorder} ${theme.hoverGlow}`}
            >
              <div
                className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at center, ${theme.radialColor} 0%, transparent 65%)`
                }}
              ></div>

              <div className={`p-3 rounded-xl border border-white/5 transition-all duration-300 z-10 mb-4 ${theme.bgGlow} group-hover:border-white/10`}>
                <IconComponent className={`w-6 h-6 transition-transform duration-300 group-hover:scale-110 ${theme.iconColor}`} />
              </div>

              <span className="text-zinc-300 text-sm font-medium group-hover:text-white transition-colors duration-300 z-10 leading-snug">
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
