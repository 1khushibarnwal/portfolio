import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';

type FilterId = 'all' | 'core' | 'exploration';

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'core', label: 'Backend & Full-Stack' },
  { id: 'exploration', label: 'Previous Web3 & AI' },
];

export default function Projects() {
  const [filter, setFilter] = useState<FilterId>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  const sortedProjects = [...PROJECTS].sort((a, b) => a.priority - b.priority);
  const visibleProjects =
    filter === 'all'
      ? sortedProjects
      : sortedProjects.filter((project) => project.group === filter);

  const featuredVisible = visibleProjects.filter((p) => p.featured);
  const secondaryVisible = visibleProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-b border-white/[0.06] bg-[#09090B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#818CF8]">Featured Projects</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
              Built to solve real problems and tested end to end.
            </h2>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/[0.08] bg-[#111114] p-1"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`relative rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-white' : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#6366F1]/25"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary featured projects (JDReady & Scribly) */}
        {featuredVisible.length > 0 && (
          <div className="mt-12 space-y-6">
            {featuredVisible.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group grid grid-cols-1 items-stretch gap-8 rounded-xl border border-white/[0.1] bg-[#111114] p-6 transition-colors hover:border-white/[0.18] lg:grid-cols-12 lg:p-8"
              >
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <p className="text-xs text-[#A1A1AA]">
                      <span className="text-[#818CF8] font-medium">0{project.priority}</span>
                      <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                      <span className="text-[#71717A]">{project.statusNote.split('·')[1]?.trim() || project.statusNote}</span>
                    </p>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-[28px]">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.7] text-[#D4D4D8]">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2 text-sm leading-[1.6] text-[#A1A1AA]">
                      {project.features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#818CF8]"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 space-y-4 border-t border-white/[0.07] pt-5">
                    <p className="font-mono text-xs leading-relaxed text-[#A1A1AA]">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F4F5] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-white transition-colors whitespace-nowrap"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.14] px-4 py-2 text-xs font-medium text-[#F4F4F5] hover:border-white/[0.28] hover:bg-white/[0.05] transition-colors whitespace-nowrap"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Source Code</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#A5B4FC] hover:text-white transition-colors whitespace-nowrap"
                      >
                        <span>Architecture notes</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-stretch lg:col-span-6">
                  <ProjectVisual type={project.visualType} />
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Secondary exploration projects (VeilSwap & KarmaLedger) */}
        {secondaryVisible.length > 0 && (
          <div className={featuredVisible.length > 0 ? 'mt-12' : 'mt-12'}>
            {featuredVisible.length > 0 && (
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-t border-white/[0.06] pt-10">
                <h3 className="font-display text-lg font-semibold text-[#E4E4E7]">
                  Earlier Technical Explorations
                </h3>
                <p className="text-xs text-[#71717A]">
                  Prior hands-on projects in smart contracts & attestation (not my current specialization)
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {secondaryVisible.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0F0F12] p-6 transition-colors hover:border-white/[0.16]"
                >
                  <div>
                    <p className="text-xs text-[#71717A]">
                      <span>0{project.priority}</span>
                      <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                      <span>Previous exploration</span>
                    </p>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-[#F4F4F5]">
                      {project.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                      {project.summary}
                    </p>

                    <div className="mt-5">
                      <ProjectVisual type={project.visualType} />
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-white/[0.07] pt-4">
                    <p className="font-mono text-xs text-[#71717A]">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4F4F5] hover:text-[#A5B4FC] transition-colors whitespace-nowrap"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] hover:text-white transition-colors whitespace-nowrap"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Project Architecture Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/[0.12] bg-[#111114] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <p className="text-xs text-[#818CF8] font-medium">
                    {selectedProject.category}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-[#FAFAFA]"
                  >
                    {selectedProject.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#71717A]">{selectedProject.statusNote}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] text-[#A1A1AA] hover:bg-white/[0.06] hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 text-[15px] leading-[1.7] text-[#D4D4D8]">
                {selectedProject.summary}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-[#F4F4F5]">Key Capabilities</h4>
                <ul className="mt-3 space-y-2 text-sm leading-[1.6] text-[#A1A1AA]">
                  {selectedProject.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#818CF8]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <h4 className="text-sm font-semibold text-[#F4F4F5]">Engineering Notes</h4>
                <ul className="mt-3 space-y-2 text-sm leading-[1.6] text-[#A1A1AA]">
                  {selectedProject.architectureNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#71717A]"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <p className="font-mono text-xs leading-relaxed text-[#A1A1AA]">
                  {selectedProject.stack.join(' · ')}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F4F5] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-white transition-colors"
                    >
                      <span>Open Live Site</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.14] px-4 py-2 text-xs font-medium text-[#F4F4F5] hover:bg-white/[0.06] transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
