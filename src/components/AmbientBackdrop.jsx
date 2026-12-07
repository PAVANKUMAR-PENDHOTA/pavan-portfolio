import React from 'react';

export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-[#09090B] pointer-events-none"
    >
      {/* Slow-drifting Aurora Mesh Gradients (~15% opacity, 120px blur) */}
      <div
        className="absolute -top-[18%] -left-[12%] h-[46rem] w-[46rem] rounded-full bg-[#312E81] opacity-[0.16] blur-[120px] animate-aurora-1"
        style={{ willChange: 'transform' }}
      />
      <div
        className="absolute top-[22%] -right-[14%] h-[42rem] w-[42rem] rounded-full bg-[#581C87] opacity-[0.15] blur-[120px] animate-aurora-2"
        style={{ willChange: 'transform' }}
      />
      <div
        className="absolute -bottom-[20%] left-[20%] h-[40rem] w-[40rem] rounded-full bg-[#9A3412] opacity-[0.14] blur-[120px] animate-aurora-3"
        style={{ willChange: 'transform' }}
      />

      {/* Subtle top radial vignette for depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,255,255,0.03) 0%, transparent 70%)',
        }}
      />

      {/* Faint 3% film-grain noise overlay */}
      <div className="film-grain absolute inset-0 mix-blend-overlay" />
    </div>
  );
}
