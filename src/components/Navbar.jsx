import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LUXURY_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onNavigate, onOpenInquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: LUXURY_EASE }}
        className={`pointer-events-auto mx-auto max-w-6xl rounded-full border transition-all duration-700 transition-luxury ${
          scrolled
            ? 'border-white/[0.1] bg-[#09090B]/80 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
            : 'border-white/[0.07] bg-white/[0.02] backdrop-blur-md'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 h-14">
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="Back to top"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] font-display text-xs font-bold tracking-wider text-white group-hover:border-white/30 transition-colors">
              {PROFILE.monogram}
            </span>
            <span className="hidden sm:inline-block font-display text-sm font-medium tracking-tight text-zinc-200 group-hover:text-white transition-colors">
              {PROFILE.name}
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => handleLinkClick(id)}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-all duration-300"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-white hover:bg-white/[0.12] hover:border-white/25 transition-all duration-300"
            >
              <span>Let&apos;s Build</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-full border border-white/[0.1] bg-white/[0.04] text-zinc-200 hover:text-white"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="pointer-events-auto md:hidden mx-auto mt-2 max-w-6xl rounded-3xl border border-white/[0.1] bg-[#0F0F13]/95 backdrop-blur-2xl p-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleLinkClick(id)}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl text-left text-base font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  <span>{label}</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-white text-[#09090B] py-3 px-4 text-sm font-semibold hover:bg-zinc-200 transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
