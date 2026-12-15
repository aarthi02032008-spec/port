import { FiCompass, FiTarget, FiZap } from 'react-icons/fi';
import { CURRENTLY_LEARNING } from '../../data/achievements';
import { PROFILE } from '../../data/profile';
import { SectionHeader, SectionWrapper } from '../common/MotionPrimitives';

export default function LearningAndGoalsSection() {
  return (
    <SectionWrapper id="learning">
      <SectionHeader
        eyebrow="Currently Learning & Roadmap"
        title="Where I Am Investing My Energy Today"
        subtitle="Growing intentionally from strong second-year fundamentals toward impactful AI/Software Engineering and public service."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Currently Learning */}
        <div className="lg:col-span-6">
          <div className="mb-4 flex items-center gap-2">
            <FiZap className="h-4 w-4 text-indigo-500" />
            <h3 className="font-display text-base font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Currently Learning
            </h3>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {CURRENTLY_LEARNING.map((item) => (
              <div
                key={item.title}
                className="glass-card flex flex-col justify-between rounded-2xl p-5 transition hover:border-indigo-500/35"
              >
                <div>
                  <span className="inline-block rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
                    {item.progressLabel}
                  </span>
                  <h4 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                    {item.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career Goals */}
        <div className="lg:col-span-6">
          <div className="mb-4 flex items-center gap-2">
            <FiTarget className="h-4 w-4 text-cyan-500" />
            <h3 className="font-display text-base font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Career Goals &amp; Long-Term Vision
            </h3>
          </div>

          <div className="glass-card space-y-4 rounded-3xl p-6">
            {PROFILE.careerGoals.map((goal, idx) => (
              <div
                key={goal.title}
                className={`relative pl-6 ${
                  idx !== PROFILE.careerGoals.length - 1
                    ? 'border-b border-slate-200/70 pb-4 dark:border-zinc-800'
                    : ''
                }`}
              >
                <FiCompass className="absolute left-0 top-1 h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {goal.horizon}
                </span>
                <h4 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  {goal.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-sm">
                  {goal.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
