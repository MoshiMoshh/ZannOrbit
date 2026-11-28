import { ReactNode, useEffect, useRef } from 'react';
import { waapi } from 'animejs/waapi';
import { stagger as animeStagger } from 'animejs/utils';

export type RevealVariant =
  | 'fade-up'
  | 'mask-up'
  | 'slide-left'
  | 'slide-right'
  | 'scale-up'
  | 'cascade';

interface RevealOnScrollProps {
  children: ReactNode;
  variant?: RevealVariant;
  y?: number;
  duration?: number;
  stagger?: number;
  className?: string;
  delay?: number;
}

interface VariantSpec {
  applyInitial: (el: HTMLElement, y: number) => void;
  keyframes: (y: number) => Record<string, string[] | number[]>;
}

const VARIANT_MAP: Record<RevealVariant, VariantSpec> = {
  'fade-up': {
    applyInitial: (el, y) => {
      el.style.transform = `translate3d(0, ${y}px, 0)`;
    },
    keyframes: (y) => ({
      opacity: [0, 1],
      translate: [`0 ${y}px`, '0 0px'],
    }),
  },
  'mask-up': {
    applyInitial: (el, y) => {
      el.style.clipPath = 'inset(0% 0% 100% 0%)';
      el.style.transform = `translate3d(0, ${Math.min(y, 24)}px, 0)`;
    },
    keyframes: (y) => ({
      opacity: [0, 1],
      clipPath: ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'],
      translate: [`0 ${Math.min(y, 24)}px`, '0 0px'],
    }),
  },
  'slide-left': {
    applyInitial: (el) => {
      el.style.transform = 'translate3d(36px, 0, 0)';
    },
    keyframes: () => ({
      opacity: [0, 1],
      translate: ['36px 0', '0px 0'],
    }),
  },
  'slide-right': {
    applyInitial: (el) => {
      el.style.transform = 'translate3d(-36px, 0, 0)';
    },
    keyframes: () => ({
      opacity: [0, 1],
      translate: ['-36px 0', '0px 0'],
    }),
  },
  'scale-up': {
    applyInitial: (el) => {
      el.style.transform = 'translate3d(0, 20px, 0) scale(0.94)';
    },
    keyframes: () => ({
      opacity: [0, 1],
      translate: ['0 20px', '0 0px'],
      scale: [0.94, 1],
    }),
  },
  cascade: {
    applyInitial: (el) => {
      el.style.transform = 'translate3d(14px, 26px, 0) scale(0.97)';
    },
    keyframes: () => ({
      opacity: [0, 1],
      translate: ['14px 26px', '0px 0px'],
      scale: [0.97, 1],
    }),
  },
};

export function RevealOnScroll({
  children,
  variant = 'fade-up',
  y = 28,
  duration = 0.72,
  stagger = 0.08,
  className = '',
  delay = 0,
}: RevealOnScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = Array.from(container.children) as HTMLElement[];
    if (elements.length === 0) return;

    const spec = VARIANT_MAP[variant];
    elements.forEach((el) => {
      el.style.opacity = '0';
      spec.applyInitial(el, y);
    });

    let animation: ReturnType<typeof waapi.animate> | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        elements.forEach((el) => {
          el.style.transform = '';
        });

        animation = waapi.animate(elements, {
          ...spec.keyframes(y),
          duration: Math.round(duration * 1000),
          delay:
            elements.length > 1
              ? animeStagger(Math.round(stagger * 1000), { start: Math.round(delay * 1000) })
              : Math.round(delay * 1000),
          ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
          persist: false,
        });

        animation.then(() => {
          animation?.cancel();
          elements.forEach((el) => {
            el.style.opacity = '';
            el.style.clipPath = '';
            el.style.transform = '';
            el.style.translate = '';
            el.style.scale = '';
          });
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [variant, y, duration, stagger, delay]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
