import { FiBookmark, FiShield } from 'react-icons/fi';
import { CERTIFICATIONS } from '../../data/achievements';
import { SectionHeader, SectionWrapper } from '../common/MotionPrimitives';

export default function AchievementsSection() {
  return (
    <SectionWrapper id="achievements">
      <SectionHeader
        eyebrow="Certifications & Credentials"
        title="Certifications & Technical Credentials"
        subtitle="Structured coursework, competitive hackathons, and hands-on technical workshops supporting continuous engineering growth."
      />

      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="glass-card flex flex-col justify-between rounded-2xl p-5 transition hover:border-cyan-500/35"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                    <FiShield className="h-3.5 w-3.5" />
                    {cert.issuer}
                  </span>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    {cert.status}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-sm">
                  {cert.description}
                </p>
              </div>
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
    </SectionWrapper>
  );
}
