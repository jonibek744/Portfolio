import React, { useEffect, useState } from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Language, Theme } from '../types/portfolio';
import { TranslationBundle } from '../data/translations';
import { HERO_IMAGE } from '../data/projects';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  theme: Theme;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
  t: TranslationBundle;
}

const AnimatedMetricValue: React.FC<{ value: string }> = ({ value }) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const prefix = match[1];
    const target = parseFloat(match[2]);
    const decimals = match[2].includes('.') ? match[2].split('.')[1].length : 0;
    const suffix = match[3];

    let start: number | null = null;
    const duration = 950;
    let rafId = 0;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = (target * eased).toFixed(decimals);
      setDisplay(`${prefix}${current}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  return <span>{display}</span>;
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  theme,
  onChangeLang,
  onToggleTheme,
  t,
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleCardMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="top" className="pt-6 pb-16 lg:pt-10 lg:pb-20 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Compact Hero Preference Toolbar (Theme + Language right above the fold) */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-zinc-200 dark:border-zinc-800/80 mb-10 lg:mb-12"
        >
          <p className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {t.hero.kicker}
          </p>

          <div className="flex items-center gap-3 shrink-0">
            {/* Bilingual UZ / EN Switch */}
            <div
              role="group"
              aria-label={t.langSwitchLabel}
              className="inline-flex items-center p-1 rounded-lg bg-zinc-100/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => onChangeLang('uz')}
                aria-pressed={lang === 'uz'}
                className={`min-h-[32px] px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'uz'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                O&apos;zbekcha
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[32px] px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                English
              </button>
            </div>

            {/* Light / Dark Mode Switch */}
            <motion.button
              type="button"
              onClick={onToggleTheme}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              aria-label={theme === 'dark' ? t.themeLight : t.themeDark}
              className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm text-zinc-800 dark:text-zinc-200 hover:border-cyan-500/60 transition-colors whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.themeLight}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-blue-600" />
                  <span>{t.themeDark}</span>
                </>
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Split-Screen Editorial Hero with 3D Tilt & Neon Visual Framing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-1"
          >
            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.08] text-zinc-900 dark:text-zinc-100 text-balance">
                {t.hero.headlinePrefix}{' '}
                <span className="neon-text-flow">{t.hero.headlineAccent}</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-[60ch]">
                {t.hero.lead}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 neon-btn-glow whitespace-nowrap shrink-0"
              >
                <span>{t.hero.primaryAction}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ x: 3 }}
                className="inline-flex items-center min-h-[44px] px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {t.hero.secondaryAction}
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: 1000 }}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            className="lg:col-span-6 relative"
          >
            {/* Animated Neon Glow Aura */}
            <div
              aria-hidden="true"
              className="neon-aura absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-600/30 via-cyan-400/25 to-violet-600/30 blur-2xl pointer-events-none"
            />
            {/* 3D Tilt + Animated Sweeping Neon Border Frame */}
            <motion.div
              style={{ rotateX, rotateY }}
              className="neon-beam-wrapper relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl p-[2px] bg-zinc-200 dark:bg-zinc-800 shadow-2xl"
            >
              <figure className="relative h-full w-full rounded-[14px] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt={t.hero.imageCaption}
                  className="w-full h-full lg:h-full object-cover aspect-[4/3] transition-transform duration-500 hover:scale-[1.03]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-5 py-4 text-xs text-zinc-100">
                  {t.hero.imageCaption}
                </figcaption>
              </figure>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Animated Key Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-zinc-200 dark:border-zinc-800/80"
        >
          {t.hero.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.32 + idx * 0.07 }}
              className="space-y-1"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                <AnimatedMetricValue value={stat.value} />
              </div>
              <div className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Neon Editorial Marquee Divider */}
      <div className="mt-16 border-y border-cyan-500/25 dark:border-cyan-400/25 py-3.5 overflow-hidden bg-zinc-50/75 dark:bg-zinc-900/50 backdrop-blur-sm relative z-10">
        <div className="animate-marquee text-xs font-medium text-zinc-600 dark:text-zinc-300 tracking-wide">
          {[...t.marquee, ...t.marquee].map((item, idx) => (
            <span key={idx} className="inline-flex items-center">
              <span className="px-5">{item}</span>
              <span aria-hidden="true" className="text-cyan-500 dark:text-cyan-400">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
