import React from 'react';

export default function Footer({ name, socials, ui }) {
  return (
    <footer className="py-12 border-t border-zinc-900 text-center px-4 relative">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} {name}. {ui.rights}
        </p>
        <div className="flex space-x-6 text-sm text-zinc-500">
          <a href={socials.github} target="_blank" rel="noreferrer" className="hover:text-zinc-300 transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
}