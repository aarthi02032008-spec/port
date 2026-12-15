import { FiAward, FiBookmark, FiShield } from 'react-icons/fi';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../../data/achievements';
import { SectionHeader, SectionWrapper } from '../common/MotionPrimitives';

export default function AchievementsSection() {
  return (
    <SectionWrapper id="achievements">
      <SectionHeader
        eyebrow="Achievements & Credentials"
        title="Academic Recognition & Continuous Certification"
        subtitle="Milestones earned through consistent academic focus, competitive hackathons, workshops, and co-curricular participation."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Achievements */}
        <div className="space-y-4 lg:col-span-7">
          <h3 className="font-display text-base font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Honors &amp; Co-Curricular Highlights
          </h3>
          <div className="space-y-3.5">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className="glass-card flex items-start gap-4 rounded-2xl p-5 transition hover:border-indigo-500/35"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                  <FiAward className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                    {item.category}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="space-y-4 lg:col-span-5">
          <h3 className="font-display text-base font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Certifications
          </h3>
          <div className="space-y-3.5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="glass-card rounded-2xl p-5 transition hover:border-cyan-500/35"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                    <FiShield className="h-3.5 w-3.5" />
                    {cert.issuer}
                  </span>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    {cert.status}
                  </span>
                </div>

                <h4 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-sm">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5 dark:border-indigo-400/20 dark:bg-indigo-400/5">
            <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
              <FiBookmark className="h-4 w-4 text-indigo-500" />
              Continuous Documentation
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
              Certificate credentials and project artifacts are continuously updated alongside semester coursework and hackathon participation.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
