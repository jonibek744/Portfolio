import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectCategory } from '../types/portfolio';
import { TranslationBundle } from '../data/translations';

interface AboutSectionProps {
  t: TranslationBundle['about'];
  activeCategory: ProjectCategory;
  onSelectSkillCategory: (category: ProjectCategory) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  t,
  activeCategory,
  onSelectSkillCategory,
}) => {
  return (
    <section id="about" className="py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-cyan-400 mb-2">
              {t.sectionTitle}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 text-balance">
              {t.headline}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <p>{t.p1}</p>
            <p>{t.p2}</p>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="neon-card p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/85 dark:bg-zinc-900/70 backdrop-blur-sm space-y-2.5"
            >
              <div className="text-xs font-mono font-semibold text-blue-600 dark:text-cyan-400">
                {pillar.index}
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {pillar.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Neon Interactive Tech Stack Strip (6 Core Languages) */}
        <div id="skills" className="mt-16 pt-14 border-t border-zinc-200 dark:border-zinc-800/80">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6"
          >
            <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {t.skillsTitle}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.skillsHint}</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {t.skillsList.map((skill, idx) => {
              const isHighlighted = activeCategory !== 'all' && activeCategory === skill.category;
              return (
                <motion.a
                  key={skill.id}
                  href="#projects"
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectSkillCategory(skill.category as ProjectCategory)}
                  className={`neon-card group p-4 rounded-xl border bg-white/85 dark:bg-zinc-900/75 backdrop-blur-sm flex flex-col justify-between gap-3 ${
                    isHighlighted
                      ? 'border-cyan-500/85 dark:border-cyan-400/85 shadow-[0_0_24px_-4px_rgba(6,182,212,0.4)]'
                      : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                      {skill.name}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-cyan-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {skill.role}
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
