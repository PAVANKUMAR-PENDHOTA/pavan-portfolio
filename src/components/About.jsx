import React from 'react';
import { PROFILE } from '../data/portfolioData';
import { SlowReveal, ScrollScrubText } from './MotionPrimitives';

const ABOUT_METRICS = [
  { label: 'Experience', value: '4+ Years', detail: 'Production web & UI delivery' },
  { label: 'Core Stack', value: 'MERN + Next', detail: 'React, TS, Node, Express, MongoDB' },
  { label: 'Education', value: 'M.Sc. CS', detail: 'Kakatiya University, Honors' },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Label + Portrait Card */}
          <div className="lg:col-span-4">
            <SlowReveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-6">
                01 / About Me
              </p>
              <div className="relative rounded-3xl border border-white/[0.08] bg-white/[0.02] p-3 backdrop-blur-xl max-w-xs">
                <div className="aspect-square overflow-hidden rounded-2xl bg-zinc-900">
                  <img
                    src={PROFILE.portraitImage}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-top transition-transform duration-[1100ms] transition-luxury hover:scale-105"
                  />
                </div>
                <div className="mt-3 px-1.5 pb-1 flex items-center justify-between">
                  <div>
                    <p className="font-display text-sm font-semibold text-zinc-100">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono text-[11px] text-zinc-500">
                      {PROFILE.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300">
                    Available
                  </span>
                </div>
              </div>
            </SlowReveal>
          </div>

          {/* Right Column: Scroll-Linked Scrubbed Narrative + Metrics */}
          <div className="lg:col-span-8">
            <SlowReveal delay={0.1}>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.03em] leading-[1.15]">
                <ScrollScrubText
                  text={PROFILE.aboutSummary}
                  highlightWords={['JavaScript', 'stack', '(React,', 'Node.js,', 'Express,', 'MongoDB).', 'intuitive', 'UI/UX,', 'high-quality']}
                  scrollOffset={['start 0.85', 'end 0.4']}
                  baseMinOpacity={0.22}
                />
              </h2>
            </SlowReveal>

            <SlowReveal delay={0.2}>
              <p className="mt-8 text-base sm:text-lg leading-relaxed text-zinc-400 max-w-3xl">
                {PROFILE.aboutManifesto}
              </p>
            </SlowReveal>

            {/* 3-Column Metrics Strip */}
            <SlowReveal delay={0.28}>
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {ABOUT_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 backdrop-blur-md hover:border-white/[0.15] transition-colors duration-500"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {metric.label}
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold tracking-tight text-iridescent">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </SlowReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
