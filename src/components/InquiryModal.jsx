import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  CheckCircle2,
  ArrowUpRight,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LUXURY_EASE } from './MotionPrimitives';

const FORMSUBMIT_ENDPOINT =
  'https://formsubmit.co/ajax/7804b4d52d701db9bca4e8b9f58cf826';

const PROJECT_SCOPES = [
  'Web & App Build',
  'UI/UX Design',
  'Brand & Motion',
  'Full-Stack + Security',
];

const TIMELINES = ['ASAP (2–4 wks)', '1–2 Months', 'Flexible / Ongoing'];

export default function InquiryModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(PROJECT_SCOPES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Project Inquiry] ${scope} — ${name || 'New Client'}`
    );
    const body = encodeURIComponent(
      `Hi Pavankumar,\n\nName: ${name}\nEmail: ${email}\nScope: ${scope}\nTimeline: ${timeline}\n\nProject Details:\n${message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            _replyto: email,
            _subject: `New Portfolio Inquiry: ${scope} from ${name}`,
            _template: 'table',
            _captcha: 'false',
            scope,
            timeline,
            message,
          }),
        }
      );

      const data = await response.json();
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Unable to send message right now.');
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err?.message ||
          'Could not deliver automatically. Please retry or use your email app below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#0E0E13]/95 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/[0.08]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-indigo-300">
                  Project Inquiry
                </p>
                <h3
                  id="inquiry-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-tight text-white"
                >
                  Tell me what you&apos;re building.
                </h3>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-zinc-300 hover:text-white hover:bg-white/[0.1] transition-colors"
                aria-label="Close inquiry modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                </span>
                <h4 className="font-display text-xl font-bold text-white">
                  Message sent to {PROFILE.firstName}
                </h4>
                <p className="text-sm text-zinc-400 max-w-md mx-auto">
                  Your inquiry has been delivered to{' '}
                  <span className="text-zinc-200">{PROFILE.email}</span>. Thank you for reaching out—I&apos;ll get back to you shortly.
                </p>
                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-zinc-200 transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* Scope Selection */}
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2.5">
                    What do you need?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_SCOPES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setScope(item)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${
                          scope === item
                            ? 'border-white bg-white text-[#09090B]'
                            : 'border-white/[0.1] bg-white/[0.03] text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2.5">
                    Target Timeline
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TIMELINES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTimeline(item)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${
                          timeline === item
                            ? 'border-indigo-400/60 bg-indigo-500/20 text-indigo-200'
                            : 'border-white/[0.1] bg-white/[0.03] text-zinc-400 hover:border-white/25'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-indigo-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-indigo-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label
                    htmlFor="inquiry-brief"
                    className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="inquiry-brief"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, product vision, or key deliverables..."
                    className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-indigo-400 focus:outline-none transition-colors resize-none"
                  />
                </div>

                {errorMsg && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1 font-semibold text-white underline underline-offset-2 shrink-0"
                    >
                      <span>Open Email App</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    disabled={isSubmitting}
                    className="rounded-full border border-white/[0.1] px-5 py-2.5 text-sm font-medium text-zinc-400 hover:text-white transition-colors disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FAFAFA] px-6 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-zinc-200 transition-colors disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
