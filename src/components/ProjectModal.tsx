import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, ProjectItem } from '../types/portfolio';
import { TranslationBundle } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  t: TranslationBundle['projects']['modal'];
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  lang,
  t,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  const handleCopyCode = async () => {
    if (!project) return;
    try {
      await navigator.clipboard.writeText(project.codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  const isExternalLive = Boolean(project?.liveUrl?.startsWith('http'));

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-cyan-500/30 dark:border-cyan-400/30 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 shadow-[0_0_45px_-12px_rgba(34,211,238,0.35)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar inside modal */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
              <div className="min-w-0">
                <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 truncate">
                  {project.subtitle[lang]} · {project.year}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-lg sm:text-xl font-semibold text-zinc-900 dark:text-zinc-100 truncate"
                >
                  {project.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 aspect-[16/9]">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt[lang]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h4 className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">
                  {t.metrics}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label.en}
                      className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60"
                    >
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        {metric.label[lang]}
                      </div>
                      <div className="font-display text-xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100 mt-1">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-8 space-y-2">
                  <h4 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {t.architecture}
                  </h4>
                  <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {project.summary[lang]}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {project.architecture[lang]}
                  </p>
                </div>
                <div className="md:col-span-4 space-y-2">
                  <h4 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {t.stack}
                  </h4>
                  <div className="text-sm font-mono text-zinc-800 dark:text-zinc-200 leading-loose">
                    {project.stack.join(' · ')}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {t.code}
                  </h4>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'OK' : 'Copy'}
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-zinc-950 text-zinc-200 text-xs font-mono overflow-x-auto leading-relaxed border border-zinc-800">
                  <code>{project.codeSnippet}</code>
                </pre>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target={isExternalLive ? '_blank' : undefined}
                    rel={isExternalLive ? 'noopener noreferrer' : undefined}
                    onClick={isExternalLive ? undefined : onClose}
                    className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 neon-btn-glow whitespace-nowrap shrink-0"
                  >
                    <span>{isExternalLive ? t.openSite : t.contact}</span>
                    {isExternalLive && <ExternalLink className="w-3.5 h-3.5" />}
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.github}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
