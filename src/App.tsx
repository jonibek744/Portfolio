import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Language, ProjectCategory, Theme } from './types/portfolio';
import { translations } from './data/translations';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('portfolio_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'uz' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'uz';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('portfolio_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const t = translations[lang];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAFAFA] text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors duration-200">
        <AnimatedBackground theme={theme} />
        <Navbar t={t} />
        <main className="relative z-10">
          <HeroSection
            lang={lang}
            theme={theme}
            onChangeLang={setLang}
            onToggleTheme={toggleTheme}
            t={t}
          />
          <AboutSection
            t={t.about}
            activeCategory={projectFilter}
            onSelectSkillCategory={setProjectFilter}
          />
          <ProjectsSection
            lang={lang}
            t={t.projects}
            filter={projectFilter}
            onChangeFilter={setProjectFilter}
          />
          <ContactSection t={t.contact} />
        </main>
        <div className="relative z-10">
          <Footer t={t} />
        </div>
      </div>
    </MotionConfig>
  );
}
