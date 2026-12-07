import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, Sparkles, Terminal } from 'lucide-react';
import { PROFILE, ROLE_TICKER_ITEMS } from '../data/portfolioData';
import {
  LUXURY_EASE,
  MagneticButton,
  ScrollScrubText,
} from './MotionPrimitives';

export default function HeroSection({ onNavigate, onOpenInquiry }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // GPU-only parallax & opacity shifts as user scrolls past hero
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLE_TICKER_ITEMS.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex flex-col justify-center pt-24 pb-10 sm:pt-28 sm:pb-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Top Metadata Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: LUXURY_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 mb-7 sm:mb-9"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-xs tracking-wide text-zinc-300">
              {PROFILE.name} &bull; {PROFILE.location}
            </span>
          </div>

          {/* Fluid Morphing Role Ticker */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-1.5 backdrop-blur-md overflow-hidden">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
            <span className="font-mono text-xs text-zinc-500">Crafting:</span>
            <div className="relative h-5 min-w-[140px] sm:min-w-[155px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLE_TICKER_ITEMS[roleIndex]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.65, ease: LUXURY_EASE }}
                  className="absolute inset-0 flex items-center font-mono text-xs font-medium text-iridescent whitespace-nowrap"
                >
                  {ROLE_TICKER_ITEMS[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-8">
            {/* Tight-Tracked Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.15, delay: 0.08, ease: LUXURY_EASE }}
              className="font-display font-bold tracking-[-0.04em] leading-[0.98] text-[2.45rem] sm:text-[3.75rem] lg:text-[4.65rem] text-[#FAFAFA]"
            >
              From concept to production—I build{' '}
              <span className="text-iridescent">
                whatever the project demands.
              </span>
            </motion.h1>

            {/* Sub-copy & Role Ticker Strip */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.22, ease: LUXURY_EASE }}
              className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-400"
            >
              Hi, I&apos;m <span className="text-zinc-100 font-medium">{PROFILE.firstName}</span> —{' '}
              {PROFILE.roleTitle}. {PROFILE.subHeadline}
            </motion.p>

            {/* Role Capabilities Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.32, ease: LUXURY_EASE }}
              className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-zinc-500"
            >
              {ROLE_TICKER_ITEMS.map((item, idx) => (
                <React.Fragment key={item}>
                  <span
                    className={`transition-colors duration-500 ${
                      idx === roleIndex ? 'text-zinc-100' : 'text-zinc-500'
                    }`}
                  >
                    {item}
                  </span>
                  {idx < ROLE_TICKER_ITEMS.length - 1 && (
                    <span className="text-zinc-700">&bull;</span>
                  )}
                </React.Fragment>
              ))}
            </motion.div>

            {/* Magnetic Pill CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.4, ease: LUXURY_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center gap-3 rounded-full bg-[#FAFAFA] px-7 py-3.5 text-sm font-semibold text-[#09090B] shadow-[0_0_40px_rgba(255,255,255,0.12)] hover:bg-white transition-colors"
              >
                <span>Explore Selected Work</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#09090B] text-white transition-transform duration-500 transition-luxury group-hover:rotate-45">
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </span>
              </MagneticButton>

              <MagneticButton
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-zinc-200 backdrop-blur-md hover:border-white/25 hover:bg-white/[0.07] transition-all duration-300"
              >
                <span>Start a Project</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Editorial Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.15, delay: 0.25, ease: LUXURY_EASE }}
            style={{ y: portraitY, opacity: portraitOpacity, willChange: 'transform, opacity' }}
            className="lg:col-span-4 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[330px]">
              {/* Muted ambient glow behind glass card */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#312E81]/30 via-[#581C87]/20 to-[#9A3412]/25 blur-[60px] pointer-events-none"
              />

              <div className="relative rounded-3xl border border-white/[0.08] bg-[#111115]/80 p-3 backdrop-blur-xl shadow-2xl">
                <div className="relative aspect-[4/4.4] overflow-hidden rounded-2xl bg-zinc-900">
                  <img
                    src={PROFILE.heroImage}
                    alt={`${PROFILE.name} — ${PROFILE.roleTitle}`}
                    className="h-full w-full object-cover object-top transition-transform duration-[1100ms] transition-luxury hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {PROFILE.name}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-400">
                        {PROFILE.roleTitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Glass Experience Pill */}
                <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/20 text-indigo-300">
                      <Terminal className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-zinc-100">
                        {PROFILE.experienceYears} Years Experience
                      </p>
                      <p className="font-mono text-[10px] text-zinc-500">
                        React &bull; Node &bull; UI/UX
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hero Scroll-Linked Color-Grade Scrubbing Statement */}
        <div className="mt-10 sm:mt-14 pt-8 border-t border-white/[0.06]">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 mb-3">
            Scroll to illuminate &darr;
          </p>
          <div className="font-display text-xl sm:text-2xl lg:text-3xl font-medium leading-snug tracking-tight max-w-4xl">
            <ScrollScrubText
              text="Design precision, full-stack architecture, and security-hardened delivery unified under one craft."
              highlightWords={['precision,', 'full-stack', 'security-hardened', 'craft.']}
              scrollOffset={['start 0.92', 'end 0.55']}
              baseMinOpacity={0.35}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
