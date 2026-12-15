import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheckCircle, FiExternalLink, FiGithub, FiLayers, FiX } from 'react-icons/fi';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${project.accent} px-3 py-1 text-xs font-semibold text-white`}
                >
                  <FiLayers className="h-3 w-3" />
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-slate-400 hover:text-slate-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-white"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
              {project.summary}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  Problem
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Solution
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Key Features Implemented
              </h4>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 rounded-xl border border-slate-200/70 bg-slate-50/70 p-2.5 text-xs text-slate-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300"
                  >
                    <FiCheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500 dark:text-indigo-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Tech Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                Key Engineering Takeaway
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
                {project.learningOutcome}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-zinc-800">
              {!(project.github && project.github.trim()) && (
                <span className="mr-auto rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500 dark:bg-zinc-800/80 dark:text-zinc-400">
                  {project.availabilityLabel || 'Academic Project'}
                </span>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                Close
              </button>
              {project.github && project.github.trim() && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400"
                >
                  <FiGithub className="h-3.5 w-3.5" />
                  Explore on GitHub
                  <FiExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
