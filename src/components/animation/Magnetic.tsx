import { useRef, ReactNode, PointerEvent } from 'react';
import { waapi } from 'animejs/waapi';

export function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (left + width / 2)) * 0.28;
    const dy = (e.clientY - (top + height / 2)) * 0.28;

    waapi.animate(ref.current, {
      translate: `${dx.toFixed(1)}px ${dy.toFixed(1)}px`,
      duration: 280,
      ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
    });
  };

  const handlePointerLeave = () => {
    if (!ref.current) return;
    const el = ref.current;
    const anim = waapi.animate(el, {
      translate: '0px 0px',
      duration: 420,
      ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
      persist: false,
    });
    anim.then(() => {
      anim.cancel();
      el.style.translate = '';
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      {children}
    </div>
  );
}
