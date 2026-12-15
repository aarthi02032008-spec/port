import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaCss3Alt } from 'react-icons/fa6';
import { FiCloud, FiDatabase, FiLayers } from 'react-icons/fi';
import {
  SiEthereum,
  SiFlask,
  SiGit,
  SiGooglecloud,
  SiGooglecolab,
  SiHtml5,
  SiNumpy,
  SiPandas,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSolidity,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { SKILL_CATEGORIES, TECH_STACK } from '../../data/skills';
import { SectionHeader, SectionWrapper } from '../common/MotionPrimitives';

const TECH_ICON_MAP = {
  python: SiPython,
  scikitlearn: SiScikitlearn,
  pandas: SiPandas,
  numpy: SiNumpy,
  react: SiReact,
  flask: SiFlask,
  html5: SiHtml5,
  css3: FaCss3Alt,
  solidity: SiSolidity,
  ethereum: SiEthereum,
  hardhat: FiLayers,
  database: FiDatabase,
  git: SiGit,
  cloud: SiGooglecloud,
  vscode: VscVscode,
  colab: SiGooglecolab,
};

const LEVEL_STYLES = {
  Intermediate:
    'bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/25',
  Beginner:
    'bg-indigo-500/10 text-indigo-700 border-indigo-500/20 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/25',
  Learning:
    'bg-cyan-500/10 text-cyan-700 border-cyan-500/20 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/25',
  'Currently Learning':
    'bg-violet-500/10 text-violet-700 border-violet-500/20 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/25',
  Foundational:
    'bg-amber-500/10 text-amber-700 border-amber-500/20 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/25',
  Basic:
    'bg-slate-500/10 text-slate-700 border-slate-500/20 dark:bg-zinc-700/30 dark:text-zinc-300 dark:border-zinc-700',
};

export default function SkillsSection() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeId) || SKILL_CATEGORIES[0];

  return (
    <SectionWrapper id="skills">
      <SectionHeader
        eyebrow="Skills & Stack"
        title="Technical Foundations & Toolset"
        subtitle="An honest, transparent map of my current proficiency—combining practical project experience with active study across AI/ML, Web, and Blockchain."
      />

      {/* Interactive Category Tabs */}
      <div
        role="tablist"
        aria-label="Skill categories"
        className="mb-8 flex flex-wrap gap-2"
      >
        {SKILL_CATEGORIES.map((category) => {
          const isActive = category.id === activeId;
          return (
            <button
              key={category.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => setActiveId(category.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                isActive
                  ? 'bg-slate-900 text-white shadow-sm dark:bg-white dark:text-zinc-950'
                  : 'border border-slate-200 bg-white/70 text-slate-600 hover:border-indigo-400 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-indigo-500 dark:hover:text-white'
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Active Category Panel */}
      <div className="glass-card rounded-3xl p-6 sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-2 border-b border-slate-200/80 pb-4 dark:border-zinc-800 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {activeCategory.label}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
              {activeCategory.description}
            </p>
          </div>
          <span className="font-mono text-xs text-slate-400 dark:text-zinc-500">
            {activeCategory.skills.length} skills
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {activeCategory.skills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-950/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  {skill.name}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    LEVEL_STYLES[skill.level] || LEVEL_STYLES.Beginner
                  }`}
                >
                  {skill.level}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800"
              >
                <motion.div
                  key={`${activeCategory.id}-${skill.name}`}
                  initial={shouldReduceMotion ? { width: `${skill.progress}%` } : { width: 0 }}
                  animate={{ width: `${skill.progress}%` }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Grid */}
      <div className="mt-12">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Tech Stack &amp; Environments
          </h3>
          <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">
            Windows · VS Code · Google Colab
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
          {TECH_STACK.map((tech) => {
            const Icon = TECH_ICON_MAP[tech.iconKey] || FiCloud;
            return (
              <div
                key={tech.name}
                className="glass-card group flex items-center gap-3 rounded-2xl p-3.5 transition hover:-translate-y-0.5 hover:border-indigo-500/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition group-hover:bg-indigo-500/10 group-hover:text-indigo-600 dark:bg-zinc-800 dark:text-zinc-200 dark:group-hover:bg-indigo-400/15 dark:group-hover:text-indigo-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    {tech.name}
                  </p>
                  <p className="truncate text-[11px] text-slate-500 dark:text-zinc-400">
                    {tech.category}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
