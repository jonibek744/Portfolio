import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, ProjectCategory, ProjectItem } from '../types/portfolio';
import { TranslationBundle } from '../data/translations';
import { projectsData } from '../data/projects';
import { ResilientImage } from './ResilientImage';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  lang: Language;
  t: TranslationBundle['projects'];
  filter: ProjectCategory;
  onChangeFilter: (cat: ProjectCategory) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  t,
  filter,
  onChangeFilter,
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return projectsData;
    return projectsData.filter((p) => p.category === filter);
  }, [filter]);

  const filterButtons: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: t.filters.all },
    { id: 'web', label: t.filters.web },
    { id: 'bot', label: t.filters.bot },
  ];

  return (
    <section
      id="projects"
      className="py-20 lg:py-24 border-t border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-cyan-400 mb-2">
              {t.sectionTitle}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 text-balance">
              {t.headline}
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              {t.subtitle}
            </p>
          </div>

          {/* Interactive Filter Tabs with Shared Spring Indicator */}
          <div
            role="tablist"
            aria-label={t.sectionTitle}
            className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-zinc-100/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 backdrop-blur-sm self-start lg:self-auto"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onChangeFilter(btn.id)}
                  className={`relative min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-800 shadow-sm border border-cyan-500/30 dark:border-cyan-400/30"
                    />
                  )}
                  <span className="relative z-10">{btn.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Balanced 2-Column Editorial Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isExternalLive = project.liveUrl?.startsWith('http');
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -6 }}
                  className="neon-card group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/85 dark:bg-zinc-900/70 backdrop-blur-sm overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left flex flex-col flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt[lang]}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                      <div>
                        <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2">
                          {project.subtitle[lang]} · {project.year}
                        </div>
                        <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100 leading-snug group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                          {project.title[lang]}
                        </h3>
                        <p className="mt-2.5 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          {project.summary[lang]}
                        </p>
                      </div>
                    </div>
                  </button>

                  <div className="px-6 py-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-3 text-xs font-medium">
                    <span className="font-mono text-zinc-500 dark:text-zinc-400 truncate">
                      {project.stack.join(' · ')}
                    </span>
                    <div className="flex items-center gap-4 shrink-0">
                      {isExternalLive && project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap"
                        >
                          <span>{t.visitLive}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-blue-600 dark:text-cyan-400 hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        <span>{t.viewDetails}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        t={t.modal}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
