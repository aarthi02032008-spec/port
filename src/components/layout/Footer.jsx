import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { PROFILE } from '../../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 dark:border-zinc-800/80 dark:bg-zinc-950/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 font-display text-xs font-bold text-white">
              {PROFILE.monogram}
            </span>
            <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
              {PROFILE.name}
            </span>
            <span className="font-mono text-xs text-slate-400 dark:text-zinc-500">
              · {PROFILE.domain}
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-zinc-400">
            {PROFILE.tagline} Built with React, Tailwind CSS, and Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
          >
            <FiGithub className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
          >
            <FiLinkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.email}
            aria-label="Send Email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
          >
            <FiMail className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-medium text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
          >
            <FiArrowUp className="h-3.5 w-3.5" />
            Top
          </a>
        </div>
      </div>

      <div className="border-t border-slate-200/60 py-4 text-center text-xs text-slate-500 dark:border-zinc-900 dark:text-zinc-500">
        © {year} {PROFILE.name}. Crafted in Ariyalur, Tamil Nadu, India.
      </div>
    </footer>
  );
}
