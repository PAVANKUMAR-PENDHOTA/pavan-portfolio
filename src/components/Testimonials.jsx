import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/portfolioData';
import {
  SlowReveal,
  staggerContainerVariants,
  staggerItemVariants,
} from './MotionPrimitives';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <SlowReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">
                05 / Collaborators
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#FAFAFA]">
                Trusted by <span className="text-iridescent">teams.</span>
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-sm">
              Words from engineers, designers, and managers I have built alongside.
            </p>
          </div>
        </SlowReveal>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {TESTIMONIALS_DATA.map(({ name, role, text }) => (
            <motion.blockquote
              key={name}
              variants={staggerItemVariants}
              className="group relative flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#111115]/70 p-7 backdrop-blur-xl hover:border-white/[0.16] transition-colors duration-500"
            >
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-indigo-300 mb-5">
                  <Quote className="w-4 h-4" />
                </span>
                <p className="font-display text-lg sm:text-xl font-medium leading-relaxed text-zinc-100">
                  &ldquo;{text}&rdquo;
                </p>
              </div>

              <footer className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {name}
                  </p>
                  <p className="font-mono text-xs text-zinc-500">{role}</p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-600">
                  Verified
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
