import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TECH_STACK_MARQUEE } from '@/data/techStack';

export function TechStackMarquee() {
  const marqueeRef1 = useRef<HTMLDivElement>(null);
  const marqueeRef2 = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    if (!marqueeRef1.current || !marqueeRef2.current) return;

    // Create seamless marquee using GSAP
    const animateMarquee = (ref: HTMLDivElement, direction: 1 | -1) => {
      const container = ref;
      const content = container.firstElementChild as HTMLElement;
      if (!content) return null;

      const totalWidth = content.offsetWidth;
      
      return gsap.to(container, {
        x: direction === 1 ? -totalWidth : totalWidth,
        ease: "none",
        duration: 25,
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize(x => parseFloat(x) % totalWidth)
        }
      });
    };

    const tweens = [
      animateMarquee(marqueeRef1.current, 1),
      animateMarquee(marqueeRef2.current, -1),
    ].filter(Boolean) as gsap.core.Tween[];

    // dua baris teks raksasa yang jalan terus walau nggak kelihatan itu mahal — pause di luar viewport
    const observer = new IntersectionObserver(
      ([entry]) => tweens.forEach((tween) => (entry.isIntersecting ? tween.play() : tween.pause())),
      { rootMargin: '200px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
      tweens.forEach((tween) => tween.kill());
    };
  }, []);

  // Duplicate items to ensure seamless scroll
  const marqueeItems = [...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE];

  return (
    <section ref={sectionRef} className="py-20 overflow-hidden relative flex flex-col gap-6">
      {/* Section dividers */}
      <div className="section-divider absolute top-0 left-0 right-0" />
      <div className="section-divider absolute bottom-0 left-0 right-0" />
      
      {/* Overlay Gradients for fade effect on edges */}
      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      {/* Marquee Row 1 */}
      <div className="flex whitespace-nowrap will-change-transform" ref={marqueeRef1}>
        <div className="flex gap-10 px-4">
          {marqueeItems.map((tech, idx) => (
            <span 
              key={`m1-${idx}`} 
              className="text-5xl md:text-7xl font-bold text-white/[0.04] transition-colors duration-500 hover:text-accent-purple/20 cursor-default select-none"
              style={{ WebkitTextStroke: '1px rgba(255,255,255,0.03)' }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 (Reverse) */}
      <div className="flex whitespace-nowrap will-change-transform justify-end" ref={marqueeRef2} style={{ marginLeft: '-100%' }}>
        <div className="flex gap-10 px-4">
          {[...marqueeItems].reverse().map((tech, idx) => (
            <span 
              key={`m2-${idx}`} 
              className="text-5xl md:text-7xl font-bold text-white/[0.04] transition-colors duration-500 hover:text-accent-blue/20 cursor-default select-none"
              style={{ WebkitTextStroke: '1px rgba(255,255,255,0.03)' }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
