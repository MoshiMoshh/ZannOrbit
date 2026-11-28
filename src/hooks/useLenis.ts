import { useEffect } from 'react';
import Lenis from 'lenis';

export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      const href = target?.getAttribute('href');

      if (href?.startsWith('#') && href.length > 1) {
        const destination = document.querySelector<HTMLElement>(href);
        if (!destination) return;
        e.preventDefault();
        lenis.scrollTo(destination, { duration: 1.05 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, []);
}
