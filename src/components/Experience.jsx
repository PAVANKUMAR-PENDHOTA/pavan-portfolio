import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Terminal } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';
import {
  SlowReveal,
  staggerContainerVariants,
  staggerItemVariants,
} from './MotionPrimitives';

const TYPE_ICONS = {
  work: Briefcase,
  learning: Terminal,
  education: GraduationCap,
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SlowReveal>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">
                  04 / Journey
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#FAFAFA]">
                  Experience &amp; <span className="text-iridescent">Education.</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400">
                  From a Master&apos;s in Computer Science to shipping enterprise React &amp; Next.js products and leading frontend architecture as an independent engineer.
                </p>
              </SlowReveal>
            </div>
          </div>

          {/* Right Timeline */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="lg:col-span-8 relative space-y-5 before:hidden sm:before:block before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-white/[0.08]"
          >
            {EXPERIENCE_TIMELINE.map((item, idx) => {
              const Icon = TYPE_ICONS[item.type] || Briefcase;
              const isCurrent = item.badge === 'Current';

              return (
                <motion.div
                  key={`${item.role}-${idx}`}
                  variants={staggerItemVariants}
                  className="relative sm:pl-14"
                >
                  {/* Timeline Node */}
                  <div
                    className={`hidden sm:flex absolute left-0 top-6 h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md ${
                      isCurrent
                        ? 'border-indigo-400/40 bg-indigo-500/15 text-indigo-300'
                        : 'border-white/[0.1] bg-[#111115] text-zinc-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Glassmorphic Timeline Card */}
                  <div className="rounded-3xl border border-white/[0.08] bg-[#111115]/75 p-6 sm:p-7 backdrop-blur-xl hover:border-white/[0.16] transition-colors duration-500">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[11px] ${
                          isCurrent
                            ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                            : 'border-white/[0.08] bg-white/[0.03] text-zinc-400'
                        }`}
                      >
                        {item.badge}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white">
                      {item.role}
                    </h3>
                    <p className="mt-1 font-mono text-xs sm:text-sm text-indigo-300/90">
                      {item.company}
                    </p>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
