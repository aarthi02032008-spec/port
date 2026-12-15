import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiExternalLink, FiFolder, FiGithub, FiStar } from 'react-icons/fi';
import { PROFILE } from '../../data/profile';
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/projects';
import { useGitHubData } from '../../hooks/useGitHubData';
import { SectionHeader, SectionWrapper } from '../common/MotionPrimitives';
import ProjectModal from '../modals/ProjectModal';

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const { loading: ghLoading, profile: ghProfile, repos: ghRepos, error: ghError } =
    useGitHubData(PROFILE.githubUsername);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <SectionWrapper id="projects">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Building to Learn, Solving Real Problems"
          subtitle="Hands-on engineering projects across AI & ML, Full-Stack Web dashboards, and Ethereum smart contracts. Click any card for the full problem-solution breakdown."
        />

        {/* Category Filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap gap-2 md:mb-14"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white/70 text-slate-600 hover:border-indigo-400 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-indigo-500 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <motion.article
            key={project.id}
            layout
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="glass-card group flex flex-col justify-between rounded-3xl p-6 transition hover:border-indigo-500/40"
          >
            <div>
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-full bg-gradient-to-r ${project.accent} px-2.5 py-0.5 text-[11px] font-semibold text-white`}
                >
                  {project.category}
                </span>
                {project.featured && (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Featured
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-lg font-bold leading-snug text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                {project.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                {project.summary}
              </p>

              {/* Problem snippet */}
              <div className="mt-4 rounded-xl border border-slate-200/70 bg-slate-50/70 p-3 dark:border-zinc-800/80 dark:bg-zinc-950/60">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Problem Solved
                </span>
                <p className="mt-1 line-clamp-2 text-xs text-slate-700 dark:text-zinc-300">
                  {project.problem}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-200/70 pt-4 dark:border-zinc-800/80">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-zinc-800/90 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:bg-zinc-800/90 dark:text-zinc-400">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-500 focus:outline-none focus-visible:underline dark:text-indigo-400"
                >
                  View Case Study
                  <FiArrowUpRight className="h-3.5 w-3.5" />
                </button>

                {project.github && project.github.trim() ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Explore ${project.title} on GitHub`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-indigo-600 dark:text-zinc-300 dark:hover:text-indigo-400"
                  >
                    <FiGithub className="h-3.5 w-3.5" />
                    Explore on GitHub
                  </a>
                ) : (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500 dark:bg-zinc-800/80 dark:text-zinc-400">
                    {project.availabilityLabel || 'Academic Project'}
                  </span>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Live GitHub Integration Strip */}
      <div className="glass-card mt-12 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-zinc-800 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-zinc-950">
              <FiGithub className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                GitHub Activity &amp; Repositories
              </h3>
              <p className="font-mono text-xs text-slate-500 dark:text-zinc-400">
                @{PROFILE.githubUsername}
                {ghProfile && typeof ghProfile.public_repos === 'number'
                  ? ` · ${ghProfile.public_repos} public repositories`
                  : ''}
              </p>
            </div>
          </div>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-indigo-500 dark:hover:text-indigo-400 sm:self-auto"
          >
            View GitHub Profile
            <FiExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {ghLoading ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-24 animate-pulse rounded-2xl bg-slate-200/60 dark:bg-zinc-800/60"
              />
            ))}
          </div>
        ) : !ghError && ghRepos.length > 0 ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ghRepos.slice(0, 6).map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 transition hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-indigo-500"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 truncate font-mono text-xs font-semibold text-slate-900 dark:text-zinc-100">
                      <FiFolder className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                      {repo.name}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                      <FiStar className="h-3 w-3" />
                      {repo.stargazers_count}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-slate-600 dark:text-zinc-400">
                    {repo.description || 'Repository hosted on GitHub.'}
                  </p>
                </div>
                {repo.language && (
                  <span className="mt-3 inline-block font-mono text-[11px] text-indigo-600 dark:text-indigo-400">
                    {repo.language}
                  </span>
                )}
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/60 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
              Explore all source code, smart contracts, and ML experiments directly on GitHub at{' '}
              <span className="font-mono font-semibold text-slate-800 dark:text-zinc-200">
                github.com/{PROFILE.githubUsername}
              </span>
              .
            </p>
            <a
              href={`${PROFILE.links.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 font-mono text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Browse Repositories →
            </a>
          </div>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </SectionWrapper>
  );
}
