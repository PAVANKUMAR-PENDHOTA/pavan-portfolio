import React, { useState } from 'react';
import {
  Copy,
  Check,
  ArrowUpRight,
  Phone,
  MapPin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton, SlowReveal } from './MotionPrimitives';

function GitHubGlyph({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInGlyph({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function FooterCTA({ onOpenInquiry }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.08] pt-10 sm:pt-14 pb-10 px-4 sm:px-6 lg:px-8"
    >
      {/* Full-bleed color-graded ambient banner layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-24 left-[10%] h-[28rem] w-[28rem] rounded-full bg-[#312E81] opacity-[0.18] blur-[120px]" />
        <div className="absolute top-10 right-[12%] h-[26rem] w-[26rem] rounded-full bg-[#581C87] opacity-[0.16] blur-[120px]" />
        <div className="absolute -bottom-24 left-[40%] h-[24rem] w-[24rem] rounded-full bg-[#9A3412] opacity-[0.15] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Main Full-Bleed Glass Banner */}
        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.1] bg-[#111115]/70 p-8 sm:p-14 lg:p-16 backdrop-blur-2xl">
          <SlowReveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-400 mb-5">
              06 / Start Something New
            </p>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.04em] leading-[0.98] text-[#FAFAFA] max-w-4xl">
              Have an ambitious idea?{' '}
              <span className="text-iridescent">Let&apos;s build it.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm sm:text-lg leading-relaxed text-zinc-400">
              I&apos;m always open to discussing new products, creative engineering challenges, UI/UX revamps, or full-stack builds. Reach out directly or drop a project brief in seconds.
            </p>
          </SlowReveal>

          {/* Action Bar: One-click Copy Email + Project Inquiry Modal CTA */}
          <SlowReveal delay={0.14}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={onOpenInquiry}
                className="group inline-flex items-center gap-3 rounded-full bg-[#FAFAFA] px-7 py-3.5 text-sm font-semibold text-[#09090B] shadow-[0_0_40px_rgba(255,255,255,0.12)] hover:bg-white transition-colors"
              >
                <span>Open Project Inquiry</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#09090B] text-white transition-transform duration-500 transition-luxury group-hover:rotate-45">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-3 rounded-full border border-white/[0.14] bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-zinc-100 hover:bg-white/[0.09] hover:border-white/25 transition-all duration-300"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-zinc-400" />
                    <span className="truncate max-w-[210px] sm:max-w-none">
                      {PROFILE.email}
                    </span>
                  </>
                )}
              </button>
            </div>
          </SlowReveal>

          {/* Direct Contact Details Strip */}
          <SlowReveal delay={0.22}>
            <div className="mt-12 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-start gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 hover:border-white/[0.15] transition-colors"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-indigo-300">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-200 truncate group-hover:text-white">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="group flex items-start gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 hover:border-white/[0.15] transition-colors"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-purple-300">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-200 group-hover:text-white">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-amber-300">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-200">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </SlowReveal>
        </div>

        {/* Bottom Legal & Socials Bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 px-2 text-xs text-zinc-500">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Crafted with React, Tailwind &amp; Framer Motion.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2 text-zinc-300 hover:text-white hover:border-white/[0.2] transition-colors"
            >
              <GitHubGlyph className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2 text-zinc-300 hover:text-white hover:border-white/[0.2] transition-colors"
            >
              <LinkedInGlyph className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
