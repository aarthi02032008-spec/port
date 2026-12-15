import { motion, useReducedMotion } from 'framer-motion';
import {
  FiArrowRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from 'react-icons/fi';
import { PROFILE } from '../../data/profile';
import { useTypingEffect } from '../../hooks/useTypingEffect';

const QUICK_METRICS = [
  { label: 'Current CGPA', value: '8.25', detail: '4th Sem · CSE (AI & ML)' },
  { label: 'Hands-On Projects', value: '7+', detail: 'AI, Full-Stack & Web3' },
  { label: 'Academic Distinction', value: '3×', detail: 'School First (10th–12th)' },
  { label: 'Expected Grad', value: '2029', detail: 'KGiSL Institute of Tech' },
];

export default function HeroSection({ onOpenResume }) {
  const typedRole = useTypingEffect(PROFILE.typingRoles);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/70 pt-28 pb-20 dark:border-zinc-800/70 sm:pt-36 sm:pb-28"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/20 via-violet-500/15 to-cyan-400/20 blur-3xl dark:from-indigo-500/20 dark:via-violet-500/15 dark:to-cyan-500/15"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-indigo-500/25 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur dark:border-indigo-400/25 dark:bg-zinc-900/80 dark:text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{PROFILE.academicStatus}</span>
              <span className="hidden text-slate-400 sm:inline">·</span>
              <span className="hidden items-center gap-1 text-slate-500 dark:text-zinc-400 sm:inline-flex">
                <FiMapPin className="h-3 w-3" />
                Ariyalur, India
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="gradient-text block sm:inline">{PROFILE.name}</span>
            </h1>

            <p className="mt-4 font-display text-lg font-semibold text-slate-700 dark:text-zinc-200 sm:text-xl">
              {PROFILE.title}
            </p>

            <div className="mt-3 flex min-h-[2rem] items-center font-mono text-sm text-indigo-600 dark:text-indigo-400 sm:text-base">
              <span className="mr-2 text-slate-400 dark:text-zinc-500">&gt;</span>
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-indigo-500 dark:bg-indigo-400"
              />
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-lg">
              <span className="font-semibold text-slate-900 dark:text-zinc-100">
                &ldquo;{PROFILE.tagline}&rdquo;
              </span>{' '}
              Building practical software across Artificial Intelligence, Machine Learning,
              Web Development, and Blockchain while growing every day through discipline and curiosity.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                Explore Projects
                <FiArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-indigo-400 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
              >
                <FiDownload className="h-4 w-4" />
                Resume
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-300 dark:hover:bg-zinc-800/70 dark:hover:text-white"
              >
                Contact Me
              </a>
            </div>

            {/* Social Row */}
            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                Connect
              </span>
              <span className="h-px w-6 bg-slate-300 dark:bg-zinc-700" />
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
              >
                <FiGithub className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
              >
                <FiLinkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={PROFILE.links.email}
                aria-label="Email"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
              >
                <FiMail className="h-3.5 w-3.5" />
                Email
              </a>
            </div>
          </motion.div>

          {/* Right Highlight Card */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-500/15 blur-2xl"
              />
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4 dark:border-zinc-800">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Engineering Snapshot
                  </p>
                  <p className="mt-0.5 font-display text-base font-bold text-slate-900 dark:text-white">
                    {PROFILE.institution}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                  Open to Internships
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                {QUICK_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-950/60"
                  >
                    <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-700 dark:text-zinc-200">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-zinc-400">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4 dark:border-indigo-400/20 dark:bg-indigo-400/5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                  Core Tracks
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
                  Python &amp; Scikit-learn · Flask &amp; React · Solidity, Hardhat &amp; Ethereum
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
