import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { waapi } from 'animejs/waapi';
import { Button } from '@/components/ui/Button';

interface SectionTitleProps {
  eyebrow: string;
  action?: { label: string; href: string };
  className?: string;
  centered?: boolean;
}

export function SectionTitle({ eyebrow, action, className = '', centered = false }: SectionTitleProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    bar.style.transform = 'scaleX(0)';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const anim = waapi.animate(bar, {
          scaleX: [0, 1],
          duration: 650,
          ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
          persist: false,
        });
        anim.then(() => {
          anim.cancel();
          bar.style.transform = '';
          bar.style.scale = '';
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 ${centered ? 'sm:justify-center' : ''} ${className}`}>
      <div className={centered ? 'text-center' : ''}>
        <div
          ref={barRef}
          style={{ transformOrigin: centered ? 'center' : 'left center' }}
          className={`w-10 h-[2px] bg-gradient-to-r from-amber-400 to-emerald-400 mb-4 rounded-full ${centered ? 'mx-auto' : ''}`}
        />
        <h2 className="text-xs md:text-sm font-semibold tracking-[0.2em] text-secondary uppercase">
          {eyebrow}
        </h2>
      </div>
      {action && (
        <Button variant="ghost" href={action.href} icon={ArrowUpRight} iconPosition="right">
          {action.label}
        </Button>
      )}
    </div>
  );
}
