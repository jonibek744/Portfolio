import React from 'react';
import { TranslationBundle } from '../data/translations';

interface FooterProps {
  t: TranslationBundle;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/80 py-10">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
        <div>
          © {new Date().getFullYear()} {t.brand}. {t.footer.rights}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a href="#about" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
            {t.nav.about}
          </a>
          <a href="#skills" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
            {t.nav.skills}
          </a>
          <a href="#projects" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
            {t.nav.projects}
          </a>
          <a href="#contact" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
            {t.nav.contact}
          </a>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
            ·
          </span>
          <span>{t.footer.builtWith}</span>
        </div>
      </div>
    </footer>
  );
};
