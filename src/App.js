import React, { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import AmbientBackdrop from './components/AmbientBackdrop';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import About from './components/About';
import Projects from './components/Projects';
import CapabilitiesMatrix from './components/CapabilitiesMatrix';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import FooterCTA from './components/FooterCTA';
import InquiryModal from './components/InquiryModal';

export default function App() {
  const lenisRef = useRef(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <AmbientBackdrop />
      <Navbar
        onNavigate={handleNavigate}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      <main>
        <HeroSection
          onNavigate={handleNavigate}
          onOpenInquiry={() => setInquiryOpen(true)}
        />
        <About />
        <Projects />
        <CapabilitiesMatrix />
        <Experience />
        <Testimonials />
      </main>

      <FooterCTA onOpenInquiry={() => setInquiryOpen(true)} />
      <InquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
