import { ReactNode, PointerEvent, useRef } from 'react';
import { TOKENS } from '@/constants/tokens';

interface GlassCardProps {
  opacity?: number;
  border?: boolean;
  hoverLift?: boolean;
  className?: string;
  children: ReactNode;
  glowOpacity?: number;
}

export function GlassCard({
  opacity = 0.04,
  border = true,
  hoverLift = false,
  className = '',
  children,
  glowOpacity = 0.12,
}: GlassCardProps) {
  const rafRef = useRef<number | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const card = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(clientX - rect.left).toFixed(0)}px`);
      card.style.setProperty('--my', `${(clientY - rect.top).toFixed(0)}px`);
      rafRef.current = null;
    });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`relative overflow-hidden group ${
        hoverLift
          ? 'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5'
          : ''
      } ${className}`}
      style={{
        backgroundColor: `rgba(255, 255, 255, ${opacity})`,
        border: border ? `1px solid ${TOKENS.colors.border}` : 'none',
        borderRadius: `${TOKENS.radius.default}px`,
      }}
    >
      {/* Spotlight ringan berbasis CSS custom properties tanpa alokasi state/MotionValue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, ${glowOpacity}), transparent 75%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
