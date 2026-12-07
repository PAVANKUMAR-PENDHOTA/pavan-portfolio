import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Compass, Palette, Code2, Sparkles } from 'lucide-react';
import { CAPABILITIES_MATRIX } from '../data/portfolioData';
import {
  LUXURY_EASE,
  SlowReveal,
  staggerContainerVariants,
  staggerItemVariants,
} from './MotionPrimitives';

const PILLAR_ICONS = {
  strategy: Compass,
  design: Palette,
  engineering: Code2,
  motion: Sparkles,
};

const PILLAR_GLOWS = {
  indigo: 'from-indigo-500/20 via-indigo-900/10 to-transparent',
  violet: 'from-purple-600/20 via-violet-900/10 to-transparent',
  amber: 'from-amber-600/20 via-orange-900/10 to-transparent',
  rose: 'from-rose-600/20 via-amber-800/10 to-transparent',
};

export default function CapabilitiesMatrix() {
  const [expandedId, setExpandedId] = useState('engineering');

  const toggleCard = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="capabilities"
      className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <SlowReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">
                03 / End-to-End Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#FAFAFA]">
                Full-spectrum <span className="text-iridescent">versatility.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-zinc-400">
              Instead of a noisy wall of buzzwords, every tool I use maps cleanly to four delivery pillars—click any pillar to inspect.
            </p>
          </div>
        </SlowReveal>

        {/* 4-Column Interactive Glowing Accordion Card Grid */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {CAPABILITIES_MATRIX.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || Code2;
            const isExpanded = expandedId === pillar.id;
            const glowClass = PILLAR_GLOWS[pillar.accent] || PILLAR_GLOWS.indigo;

            return (
              <motion.div
                key={pillar.id}
                variants={staggerItemVariants}
                className={`group relative overflow-hidden rounded-3xl border transition-colors duration-500 backdrop-blur-xl ${
                  isExpanded
                    ? 'border-white/[0.2] bg-white/[0.045]'
                    : 'border-white/[0.08] bg-[#111115]/70 hover:border-white/[0.15]'
                }`}
              >
                {/* Muted Glowing Radial Accent */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${glowClass} blur-[65px] transition-opacity duration-700 ${
                    isExpanded ? 'opacity-100' : 'opacity-30 group-hover:opacity-75'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => toggleCard(pillar.id)}
                  aria-expanded={isExpanded}
                  className="relative w-full p-6 text-left flex flex-col justify-between focus:outline-none"
                >
                  <div className="flex items-center justify-between w-full mb-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.04] text-zinc-100">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-zinc-500">
                        {pillar.number}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-zinc-400 transition-transform duration-500 transition-luxury ${
                          isExpanded ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-zinc-400">
                      {pillar.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {pillar.summary}
                    </p>
                  </div>

                  {/* Tool Pills Preview */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {pillar.tools.slice(0, 6).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </button>

                {/* Accordion Expandable Deliverables */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.55, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-3 border-t border-white/[0.07] space-y-2.5">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                          Core Deliverables
                        </p>
                        <ul className="space-y-2">
                          {pillar.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        {pillar.tools.length > 6 && (
                          <div className="pt-2 flex flex-wrap gap-1.5">
                            {pillar.tools.slice(6).map((tool) => (
                              <span
                                key={tool}
                                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
