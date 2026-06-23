import React from 'react';
import { Briefcase, GraduationCap, ExternalLink } from 'lucide-react';

export default function Timeline({ experience, education, ui }) {
  const parseYear = (duration, type = 'end') => {
    if (duration.toLowerCase().includes('today') || duration.toLowerCase().includes('present')) {
      return type === 'end' ? Infinity : parseInt(duration.match(/\d{4}/)?.[0] || '9999');
    }
    const years = duration.match(/\d{4}/g);
    if (!years) return 0;
    if (years.length === 1) return parseInt(years[0]);
    return type === 'end' ? parseInt(years[1]) : parseInt(years[0]);
  };

  const combinedTimeline = [
    ...experience.map(item => ({ ...item, type: 'work' })),
    ...education.map(item => ({ ...item, type: 'education' }))
  ].sort((a, b) => {
    const endA = parseYear(a.duration, 'end');
    const endB = parseYear(b.duration, 'end');
    if (endB !== endA) return endB - endA;

    const startA = parseYear(a.duration, 'start');
    const startB = parseYear(b.duration, 'start');
    return startB - startA;
  });

  return (
    <section
      id="journey"
      className="py-24 px-4 md:px-8 max-w-4xl mx-auto border-t border-zinc-900"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">{ui.title}</h2>
        <p className="text-zinc-400 max-w-lg mx-auto">{ui.subtitle}</p>
        <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full mt-4"></div>
      </div>

      {/* Timeline Container */}
      <div className="relative timeline-line pl-8 md:pl-0">
        <div className="space-y-12">
          {combinedTimeline.map((item, index) => {
            const isWork = item.type === 'work';
            const accentColorClass = isWork ? 'text-indigo-400' : 'text-violet-400';
            const borderGlowClass = isWork
              ? 'border-indigo-500 group-hover:bg-indigo-500 group-hover:shadow-[0_0_12px_rgba(99,102,241,0.6)]'
              : 'border-violet-500 group-hover:bg-violet-500 group-hover:shadow-[0_0_12px_rgba(139,92,246,0.6)]';
            const hoverTextClass = isWork ? 'group-hover:text-indigo-400' : 'group-hover:text-violet-400';

            return (
              <div key={index} className="relative md:flex md:justify-between md:items-start group">
                {/* Left Side: Duration on Desktop */}
                <div className="hidden md:block md:w-[45%] md:text-right pt-1.5">
                  <span className={`font-mono text-sm font-bold tracking-wider transition-colors duration-300 ${accentColorClass}`}>
                    {item.duration}
                  </span>
                </div>

                {/* Timeline node icon dot */}
                <div className={`absolute -left-[41px] md:left-1/2 md:-translate-x-1/2 top-1.5 w-6 h-6 rounded-full bg-zinc-950 border-2 flex items-center justify-center z-10 transition-all duration-300 group-hover:scale-125 ${borderGlowClass}`}>
                  {isWork ? (
                    <Briefcase className="w-2.5 h-2.5 text-indigo-400 group-hover:text-white transition-colors" />
                  ) : (
                    <GraduationCap className="w-2.5 h-2.5 text-violet-400 group-hover:text-white transition-colors" />
                  )}
                </div>

                {/* Right Side: Timeline Content Card */}
                <div className="md:w-[45%] glass-card p-6 rounded-2xl relative">
                  {/* Mobile Only date duration */}
                  <div className={`md:hidden font-mono text-xs font-bold mb-2 ${accentColorClass}`}>
                    {item.duration}
                  </div>
                  <h4 className={`text-lg font-display font-bold text-white transition-colors duration-300 ${hoverTextClass}`}>
                    {item.role}
                  </h4>
                  {item.website ? (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300 font-semibold mb-3 transition-colors hover:underline"
                    >
                      {item.company}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="inline-block text-sm text-emerald-400 font-semibold mb-3">
                      {item.company}
                    </span>
                  )}
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
