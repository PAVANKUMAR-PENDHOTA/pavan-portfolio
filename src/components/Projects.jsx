import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  X,
  Layers,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS_DATA } from '../data/portfolioData';
import { LUXURY_EASE, SlowReveal } from './MotionPrimitives';

/**
 * Custom editorial preview artwork for non-image system/security builds
 * so every showcase card has rich visual craft without placeholder stock photos.
 */
function ConceptualPreview({ type }) {
  if (type === 'design-system') {
    return (
      <div className="relative h-full w-full bg-[#0D0D12] p-5 flex flex-col justify-between overflow-hidden">
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-indigo-600/20 blur-[50px]" />
        <div className="absolute -left-8 -bottom-8 h-40 w-40 rounded-full bg-amber-700/20 blur-[50px]" />
        <div className="relative flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
            Token Spec v2.4
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-indigo-300">
            cubic-bezier(0.16, 1, 0.3, 1)
          </span>
        </div>
        <div className="relative grid grid-cols-3 gap-2.5 my-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="h-3 w-3 rounded-full bg-[#312E81] mb-2" />
            <p className="font-mono text-[10px] text-zinc-300">Indigo</p>
            <p className="font-mono text-[9px] text-zinc-500">#312E81</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="h-3 w-3 rounded-full bg-[#581C87] mb-2" />
            <p className="font-mono text-[10px] text-zinc-300">Violet</p>
            <p className="font-mono text-[9px] text-zinc-500">#581C87</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="h-3 w-3 rounded-full bg-[#9A3412] mb-2" />
            <p className="font-mono text-[10px] text-zinc-300">Amber</p>
            <p className="font-mono text-[9px] text-zinc-500">#9A3412</p>
          </div>
        </div>
        <div className="relative flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
          <span className="font-mono text-[10px] text-zinc-400">
            60fps GPU Transform &bull; Figma Sync
          </span>
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#0D0D12] p-5 flex flex-col justify-between overflow-hidden">
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-purple-700/20 blur-[50px]" />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
          <ShieldCheck className="w-3.5 h-3.5" /> OWASP Hardened
        </span>
        <span className="font-mono text-[10px] text-zinc-500">MERN + Kali</span>
      </div>
      <div className="relative rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-[11px] leading-relaxed text-zinc-300 my-2">
        <p className="text-zinc-500">{'// Express API Security Middleware'}</p>
        <p>
          <span className="text-indigo-300">const</span> guard = verifyJWT &amp;&amp; sanitizePayload;
        </p>
        <p className="text-emerald-400/90 mt-1">&rarr; 0 critical surface exposures</p>
      </div>
      <div className="relative flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span>Node.js &bull; Express &bull; MongoDB</span>
        <span>Ubuntu LTS</span>
      </div>
    </div>
  );
}

function ProjectDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-over Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="relative z-10 h-full w-full max-w-2xl overflow-y-auto border-l border-white/[0.1] bg-[#0C0C10]/95 backdrop-blur-2xl p-6 sm:p-10 shadow-2xl"
            style={{ willChange: 'transform' }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-0.5 font-mono text-[11px] text-zinc-300">
                    {project.primaryType}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {project.year}
                  </span>
                </div>
                <h3
                  id="drawer-project-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-zinc-300 hover:text-white hover:bg-white/[0.1] transition-colors"
                aria-label="Close project details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live Preview Window */}
            <div className="mt-7">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Live Preview
                </span>
                {project.visit && (
                  <a
                    href={project.visit}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 hover:text-indigo-200 transition-colors"
                  >
                    <span>Open Live Deployment</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#09090B]">
                {/* Browser Chrome Bar */}
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 truncate max-w-[220px] sm:max-w-xs">
                    {project.visit}
                  </span>
                  <span className="font-mono text-[10px] text-emerald-400">
                    HTTPS
                  </span>
                </div>

                <div className="aspect-[16/9] w-full overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ConceptualPreview type={project.mockupType} />
                  )}
                </div>
              </div>
            </div>

            {/* Stack Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Case Study Sections */}
            <div className="mt-8 space-y-6">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-indigo-300 mb-2">
                  The Challenge
                </h4>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-purple-300 mb-2">
                  What I Built
                </h4>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                  {project.built}
                </p>

                <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                  {project.previewHighlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-zinc-400"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/[0.12] px-5 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/[0.05] transition-colors"
              >
                Back to Projects
              </button>

              {project.visit && (
                <a
                  href={project.visit}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAFAFA] px-6 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-zinc-200 transition-colors"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) =>
          project.categories.includes(activeFilter)
        );

  // Asymmetric Bento span calculator so grid stays balanced for any filter count
  const getBentoColSpan = (index, total, isFeatured) => {
    if (total === 1) return 'md:col-span-12';
    if (total === 2) return 'md:col-span-6';
    if (total === 3) {
      return index === 0 ? 'md:col-span-12 lg:col-span-7' : index === 1 ? 'md:col-span-6 lg:col-span-5' : 'md:col-span-6 lg:col-span-12';
    }
    // 5 items in All: row 1 (7 + 5), row 2 (4 + 4 + 4) or (5 + 7)
    if (index === 0) return 'md:col-span-7';
    if (index === 1) return 'md:col-span-5';
    if (index === 4) return 'md:col-span-12 lg:col-span-4';
    return isFeatured ? 'md:col-span-6 lg:col-span-4' : 'md:col-span-6 lg:col-span-4';
  };

  return (
    <section
      id="projects"
      className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header + Capability Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <SlowReveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">
              02 / Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#FAFAFA]">
              Built across <span className="text-iridescent">disciplines.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-zinc-400">
              Click any build to open its architectural breakdown, challenge notes, and live preview.
            </p>
          </SlowReveal>

          {/* Interactive Filter Pills */}
          <SlowReveal delay={0.1}>
            <div
              className="flex flex-wrap gap-2 rounded-2xl sm:rounded-full border border-white/[0.08] bg-white/[0.02] p-1.5 backdrop-blur-xl"
              role="tablist"
              aria-label="Filter projects by capability"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-300 ${
                      isActive ? 'text-[#09090B]' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectFilter"
                        transition={{ duration: 0.55, ease: LUXURY_EASE }}
                        className="absolute inset-0 rounded-full bg-[#FAFAFA]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </SlowReveal>
        </div>

        {/* Asymmetric Bento + Editorial Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-12 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.05,
                  ease: LUXURY_EASE,
                }}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`${getBentoColSpan(
                  index,
                  filteredProjects.length,
                  project.featured
                )} group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111115]/75 backdrop-blur-xl cursor-pointer hover:border-white/[0.18] transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400`}
                style={{ willChange: 'transform, opacity' }}
              >
                {/* Muted ambient radial gradient behind dark glass card */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br ${project.accentGradient} blur-[80px] opacity-60 group-hover:opacity-100 transition-opacity duration-700`}
                />

                {/* Preview Media Area with Slow-Zoom Hover */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#0B0B0E]">
                  <div className="h-full w-full transition-transform duration-[1100ms] transition-luxury group-hover:scale-[1.06]">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ConceptualPreview type={project.mockupType} />
                    )}
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111115]/90 via-transparent to-transparent" />

                  {/* Top-left capability badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#09090B]/75 px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
                      <Layers className="w-3 h-3 text-indigo-300" />
                      {project.primaryType}
                    </span>
                  </div>

                  {/* Top-right expand cue */}
                  <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] bg-[#09090B]/75 text-zinc-200 backdrop-blur-md transition-transform duration-500 transition-luxury group-hover:scale-110 group-hover:bg-white group-hover:text-[#09090B]">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="relative p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                        {project.title}
                      </h3>
                      <span className="font-mono text-xs text-zinc-500">
                        {project.year}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-mono text-indigo-300/90">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>
                  </div>

                  {/* Focused Stack / Deliverable Tags */}
                  <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[11px] text-zinc-400 group-hover:text-white transition-colors">
                      Inspect Case &rarr;
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Click-to-Expand Case Study Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
