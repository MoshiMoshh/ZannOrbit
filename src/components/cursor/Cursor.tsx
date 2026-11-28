import { useEffect, useRef, useState } from 'react';
import { useCursor } from '@/context/CursorContext';

/**
 * Custom cursor ringan tanpa mix-blend-mode: difference dan tanpa loop RAF terus-menerus:
 * loop otomatis tidur begitu cincin menyusul posisi pointer.
 */
export function Cursor() {
  const { variant, text } = useCursor();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId: number | null = null;

    const tick = () => {
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }

      if (Math.hypot(targetX - ringX, targetY - ringY) > 0.2) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const isHover = variant === 'hover';
  const isText = variant === 'text';
  const isHidden = variant === 'hidden' || !visible;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 pointer-events-none z-[100] rounded-full flex items-center justify-center transition-[width,height,opacity,background-color,border-color] duration-200 will-change-transform ${
          isHidden ? 'opacity-0' : 'opacity-100'
        } ${
          isText
            ? 'w-20 h-20 bg-primary border border-primary'
            : isHover
              ? 'w-12 h-12 bg-amber-400/10 border border-amber-300/60'
              : 'w-7 h-7 bg-transparent border border-white/25'
        }`}
      >
        {isText && (
          <span className="text-background text-[10px] font-bold tracking-widest uppercase">{text}</span>
        )}
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-amber-300 pointer-events-none z-[100] transition-opacity duration-150 will-change-transform ${
          isHidden || isText ? 'opacity-0' : 'opacity-90'
        }`}
      />
    </>
  );
}
