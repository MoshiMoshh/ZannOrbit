import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { TECH_STACK_MARQUEE, TECH_STACK_MARQUEE_INFRA } from '@/data/techStack';

export function TechStackMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  const playStateStyle = isPaused ? { animationPlayState: 'paused' as const } : undefined;

  return (
    <section
      aria-label="Tech stack"
      className="py-20 overflow-hidden relative flex flex-col gap-6 group"
    >
      {/* Section dividers */}
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="section-divider absolute bottom-0 left-0 right-0" />

      {/* Overlay gradients for fade effect on edges */}
      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      {/* Pause / Play control */}
      <button
        type="button"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-label={isPaused ? 'Lanjutkan animasi tech stack' : 'Jeda animasi tech stack'}
        aria-pressed={isPaused}
        className="absolute top-3 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-secondary hover:text-primary hover:bg-surface transition-colors cursor-pointer"
      >
        {isPaused ? <Play className="w-3.5 h-3.5" aria-hidden="true" /> : <Pause className="w-3.5 h-3.5" aria-hidden="true" />}
        <span>{isPaused ? 'Play' : 'Pause'}</span>
      </button>

      {/* Marquee Row 1: Web, Backend & Database — bergerak ke kiri */}
      <div className="overflow-hidden">
        <div
          className="flex w-max whitespace-nowrap will-change-transform animate-marquee-left group-hover:[animation-play-state:paused]"
          style={playStateStyle}
        >
          {[0, 1].map((copy) => (
            <div
              key={`r1-copy-${copy}`}
              aria-hidden={copy === 1}
              className="flex shrink-0 gap-10 pr-10"
            >
              {TECH_STACK_MARQUEE.map((tech, idx) => (
                <span
                  key={`m1-${copy}-${idx}`}
                  className="text-5xl md:text-7xl font-bold tracking-tight text-accent-purple/75 transition-colors duration-300 hover:text-[#b4b3ff] cursor-default select-none"
                >
                  {tech}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2: Infra, Automation & Desktop — bergerak ke kanan (berlawanan) */}
      <div className="overflow-hidden">
        <div
          className="flex w-max whitespace-nowrap will-change-transform animate-marquee-right group-hover:[animation-play-state:paused]"
          style={playStateStyle}
        >
          {[0, 1].map((copy) => (
            <div
              key={`r2-copy-${copy}`}
              aria-hidden={copy === 1}
              className="flex shrink-0 gap-10 pr-10"
            >
              {TECH_STACK_MARQUEE_INFRA.map((tech, idx) => (
                <span
                  key={`m2-${copy}-${idx}`}
                  className="text-5xl md:text-7xl font-bold tracking-tight text-accent-blue/75 transition-colors duration-300 hover:text-[#96beff] cursor-default select-none"
                >
                  {tech}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
