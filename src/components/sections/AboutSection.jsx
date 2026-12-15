import { FiBookOpen, FiCompass, FiCpu, FiFeather, FiHeart, FiMusic, FiTrendingUp } from 'react-icons/fi';
import { PROFILE } from '../../data/profile';
import { SectionHeader, SectionWrapper } from '../common/MotionPrimitives';

const HOBBY_ICONS = {
  palette: FiFeather,
  book: FiBookOpen,
  music: FiMusic,
  sparkles: FiHeart,
  cpu: FiCpu,
};

export default function AboutSection() {
  return (
    <SectionWrapper id="about">
      <SectionHeader
        eyebrow="About Me"
        title="Curiosity backed by discipline and purposeful engineering."
        subtitle="My journey as a second-year Computer Science (AI & ML) student—grounded in fundamentals, guided by real projects, and driven by long-term service."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Narrative */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-300 sm:text-base">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 border-t border-slate-200/80 pt-6 dark:border-zinc-800">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Core Strengths
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {PROFILE.strengths.map((strength) => (
                <span
                  key={strength}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {strength}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Growth Mindset & Hobbies */}
        <div className="space-y-6 lg:col-span-5">
          <div className="glass-card rounded-3xl p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                <FiTrendingUp className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Deliberate Growth Areas
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  Self-awareness &amp; active personal habits
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {PROFILE.growthFocus.map((item) => (
                <div
                  key={item.area}
                  className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60"
                >
                  <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">
                    {item.area}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-400">
                <FiCompass className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Beyond the Keyboard
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  Creativity &amp; balance outside engineering
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {PROFILE.hobbies.map((hobby) => {
                const Icon = HOBBY_ICONS[hobby.icon] || FiHeart;
                return (
                  <div
                    key={hobby.label}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-slate-50/70 px-3 py-2.5 text-xs font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-indigo-500 dark:text-indigo-400" />
                    <span>{hobby.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
