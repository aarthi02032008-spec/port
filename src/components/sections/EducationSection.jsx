import { FiAward, FiBookOpen } from 'react-icons/fi';
import { EDUCATION } from '../../data/education';
import { SectionHeader, SectionWrapper } from '../common/MotionPrimitives';

export default function EducationSection() {
  return (
    <SectionWrapper id="education">
      <SectionHeader
        eyebrow="Education"
        title="Academic Timeline"
        subtitle="Consistent academic performance from school top honors to Computer Science Engineering specializing in AI & Machine Learning."
      />

      <div className="relative space-y-6 before:absolute before:left-5 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-indigo-500/60 before:via-slate-300 before:to-transparent dark:before:via-zinc-700 sm:before:left-6">
        {EDUCATION.map((item) => (
          <article key={item.id} className="relative pl-14 sm:pl-16">
            {/* Timeline dot */}
            <span
              aria-hidden="true"
              className={`absolute left-3 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:left-3.5 ${
                item.current
                  ? 'border-indigo-500 bg-indigo-600 shadow-glow'
                  : 'border-slate-300 bg-white dark:border-zinc-700 dark:bg-zinc-900'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  item.current ? 'bg-white' : 'bg-slate-400 dark:bg-zinc-500'
                }`}
              />
            </span>

            <div className="glass-card rounded-3xl p-6 transition hover:border-indigo-500/35 dark:hover:border-indigo-400/30">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {item.period}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        item.current
                          ? 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400'
                          : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                    {item.degree}
                  </h3>

                  <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-zinc-300">
                    <FiBookOpen className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    {item.institution} ·{' '}
                    <span className="text-slate-500 dark:text-zinc-400">{item.board}</span>
                  </p>
                </div>

                <div className="shrink-0 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-2.5 text-left dark:border-indigo-400/20 dark:bg-indigo-400/10 sm:text-right">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    {item.scoreLabel}
                  </span>
                  <span className="font-display text-lg font-extrabold text-indigo-600 dark:text-indigo-300">
                    {item.scoreValue}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-slate-200/70 pt-4 dark:border-zinc-800/80">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-sm"
                  >
                    <FiAward className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500 dark:text-indigo-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
