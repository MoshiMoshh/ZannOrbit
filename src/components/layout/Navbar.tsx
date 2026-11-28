import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { waapi } from 'animejs/waapi';
import { Button } from '@/components/ui/Button';
import { TOKENS } from '@/constants/tokens';
import { Magnetic } from '@/components/animation/Magnetic';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [activeItem, setActiveItem] = useState('Home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleHireClick = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const navAnim = waapi.animate(nav, {
      opacity: [0, 1],
      translate: ['0 -36px', '0 0px'],
      duration: 750,
      delay: 120,
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      persist: false,
    });
    navAnim.then(() => {
      navAnim.cancel();
      nav.style.opacity = '';
      nav.style.translate = '';
    });

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.href.slice(1)));
    const LINE = 130;

    const handleScroll = () => {
      nav.classList.toggle('nav-scrolled', window.scrollY > 50);

      let current = sections[0]?.id ?? 'home';
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top - LINE <= 0) current = section.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 50) {
        current = 'contact';
      }

      const item = NAV_ITEMS.find((navItem) => navItem.href === `#${current}`);
      if (item) setActiveItem(item.label);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-[1320px] rounded-2xl"
        style={{
          backgroundColor: 'rgba(10, 10, 11, 0.65)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: `1px solid ${TOKENS.colors.border}`,
          transition:
            'max-width 0.55s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.55s cubic-bezier(0.16, 1, 0.3, 1), padding 0.55s cubic-bezier(0.16, 1, 0.3, 1), top 0.55s cubic-bezier(0.16, 1, 0.3, 1), border-radius 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <style>{`
          .nav-scrolled {
            max-width: 900px !important;
            background-color: rgba(10, 10, 11, 0.88) !important;
            top: 16px !important;
            border-radius: 9999px !important;
            padding-top: 2px !important;
            padding-bottom: 2px !important;
          }
        `}</style>

        <div className="flex items-center justify-between px-5 lg:px-7 py-3 transition-all duration-500" id="nav-inner">
          <a href="#home" className="text-lg font-bold tracking-tight text-primary hover:opacity-80 transition-opacity">
            Zann<span className="text-amber-400">.</span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Magnetic key={item.label}>
                <a
                  href={item.href}
                  className={`relative px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    activeItem === item.label ? 'text-primary' : 'text-secondary hover:text-primary'
                  }`}
                  onClick={() => setActiveItem(item.label)}
                >
                  <span className="relative z-10">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-1 rounded-full bg-amber-400 transition-all duration-200 ${
                      activeItem === item.label ? 'w-3 opacity-100' : 'w-1 opacity-0'
                    }`}
                  />
                </a>
              </Magnetic>
            ))}
          </div>

          <div className="hidden sm:block">
            <Button variant="primary" size="sm" icon={ArrowUpRight} magnetic href="#contact" className="whitespace-nowrap">
              HIRE ME
            </Button>
          </div>

          <button
            type="button"
            className="lg:hidden p-2.5 text-secondary hover:text-primary transition-colors cursor-pointer"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Buka menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay (CSS GPU transition, zero JS unmount overhead) */}
      <div
        inert={!isMobileMenuOpen || undefined}
        className={`fixed inset-0 z-[99] lg:hidden transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute inset-0 bg-black/75"
        />

        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className={`absolute top-0 right-0 bottom-0 w-[80%] max-w-sm bg-background border-l border-border p-8 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex justify-between items-center mb-12">
            <span className="text-lg font-bold text-primary">
              Zann<span className="text-amber-400">.</span>
            </span>
            <button
              type="button"
              className="p-2.5 text-secondary hover:text-primary transition-colors cursor-pointer"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Tutup menu"
            >
              <X size={22} />
            </button>
          </div>

          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-xl font-medium py-3 px-4 rounded-xl transition-colors ${
                  activeItem === item.label
                    ? 'text-primary bg-white/[0.05]'
                    : 'text-secondary hover:text-primary hover:bg-white/[0.02]'
                }`}
                onClick={() => {
                  setActiveItem(item.label);
                  setIsMobileMenuOpen(false);
                }}
              >
                <span className="text-[11px] font-mono text-secondary mr-3">{String(idx + 1).padStart(2, '0')}</span>
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-auto pb-4">
            <Button variant="primary" className="w-full justify-center" icon={ArrowUpRight} href="#contact" onClick={handleHireClick}>
              Hire Me
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
