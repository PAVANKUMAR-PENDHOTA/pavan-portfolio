import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from 'framer-motion';

export const LUXURY_EASE = [0.16, 1, 0.3, 1];

export const slowRevealVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.0,
      ease: LUXURY_EASE,
    },
  },
};

export function SlowReveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  once = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15 }}
      transition={{ duration: 1.1, delay, ease: LUXURY_EASE }}
      className={className}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}

/**
 * MagneticButton: GPU-accelerated subtle pointer-follow pill CTA.
 * Gracefully disables magnetic pull on touch devices for clean mobile ergonomics.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ariaLabel,
  strength = 0.28,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 220, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 20, mass: 0.4 });

  const handleMouseMove = (e) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const MotionTag = href ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      type={href ? undefined : type}
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY, willChange: 'transform' }}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Scroll-linked word-by-word color-grade scrubbing:
 * Muted gray (#52525B) smoothly illuminates into crisp white (#FAFAFA)
 * and iridescent highlight shades as the user scrolls through the section.
 */
function ScrubWord({
  word,
  progress,
  start,
  end,
  isIridescent = false,
  baseMinOpacity = 0.32,
}) {
  const opacity = useTransform(progress, [start, end], [baseMinOpacity, 1]);
  const y = useTransform(progress, [start, end], [4, 0]);

  return (
    <span className="relative inline-block mr-[0.26em]">
      {/* Muted base layer */}
      <span className="text-[#52525B] select-none">{word}</span>
      {/* Illuminated overlay scrubbed by scroll */}
      <motion.span
        aria-hidden="true"
        style={{ opacity, y, willChange: 'transform, opacity' }}
        className={`absolute inset-0 ${
          isIridescent ? 'text-iridescent' : 'text-[#FAFAFA]'
        }`}
      >
        {word}
      </motion.span>
    </span>
  );
}

export function ScrollScrubText({
  text,
  highlightWords = [],
  className = '',
  scrollOffset = ['start 0.88', 'end 0.42'],
  baseMinOpacity = 0.25,
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: scrollOffset,
  });

  const words = text.split(' ');
  const highlightSet = new Set(
    highlightWords.map((w) => w.toLowerCase().replace(/[^a-z0-9-]/g, ''))
  );

  return (
    <span ref={containerRef} className={`inline-block ${className}`}>
      {words.map((word, index) => {
        const start = (index / words.length) * 0.85;
        const end = Math.min(start + 0.22, 1);
        const cleanWord = word.toLowerCase().replace(/[^a-z0-9-]/g, '');
        const isIridescent = highlightSet.has(cleanWord);

        return (
          <ScrubWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            start={start}
            end={end}
            isIridescent={isIridescent}
            baseMinOpacity={baseMinOpacity}
          />
        );
      })}
    </span>
  );
}
