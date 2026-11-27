import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TOKENS } from '@/constants/tokens';
import { Magnetic } from '@/components/animation/Magnetic';
import { motion, AnimatePresence } from 'framer-motion';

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

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.href.slice(1)));
    const LINE = 130; // batas deteksi di bawah navbar yang fixed (bottom navbar ~102px)

    const handleScroll = () => {
      nav.classList.toggle('nav-scrolled', window.scrollY > 50);

      let current = sections[0]?.id ?? 'home';
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top - LINE <= 0) current = section.id;
      }
      // 'contact' di paling bawah bisa nggak pernah lewat garis 120px kalau footer-nya pendek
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

  // Drawer mobile: kunci scroll latar, tutup pakai Escape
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
      <motion.nav
        ref={navRef}
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-6 left-1/2 z-50 w-[95%] max-w-[1320px] rounded-2xl"
        style={{
          backgroundColor: `rgba(10, 10, 11, 0.6)`,
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: `1px solid ${TOKENS.colors.border}`,
          transition: 'max-width 0.6s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.6s cubic-bezier(0.16, 1, 0.3, 1), padding 0.6s cubic-bezier(0.16, 1, 0.3, 1), top 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-radius 0.6s cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <style>{`
          .nav-scrolled {
            max-width: 900px !important;
            background-color: rgba(10, 10, 11, 0.85) !important;
            backdrop-filter: blur(18px) !important;
            -webkit-backdrop-filter: blur(18px) !important;
            top: 16px !important;
            border-radius: 9999px !important;
            padding-top: 2px !important;
            padding-bottom: 2px !important;
          }
        `}</style>
        
        <div className="flex items-center justify-between px-5 lg:px-7 py-3 transition-all duration-500" id="nav-inner">
          <a href="#home" className="text-lg font-bold tracking-tight text-primary hover:opacity-80 transition-opacity">
            Zann<span className="text-accent-purple">.</span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Magnetic key={item.label}>
                <a
                  href={item.href}
                  className={`relative px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    activeItem === item.label ? 'text-primary' : 'text-secondary/70 hover:text-primary'
                  }`}
                  onClick={() => setActiveItem(item.label)}
                >
                  <span className="relative z-10">{item.label}</span>
                  <span
                    aria-hidden
                    className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent-purple transition-opacity duration-200 ${
                      activeItem === item.label ? 'opacity-100' : 'opacity-0'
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

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden p-2 text-secondary hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Buka menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[99] lg:hidden"
            />
            
            {/* Sidebar Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-background/98 backdrop-blur-xl border-l border-white/5 z-[100] p-8 flex flex-col lg:hidden"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="text-lg font-bold text-primary">Zann<span className="text-accent-purple">.</span></span>
                <button
                  className="p-2 text-secondary hover:text-primary transition-colors"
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
                    className={`text-xl font-medium py-3 px-4 rounded-xl transition-all ${
                      activeItem === item.label 
                        ? 'text-primary bg-white/[0.03]' 
                        : 'text-secondary/60 hover:text-primary hover:bg-white/[0.02]'
                    }`}
                    onClick={() => {
                      setActiveItem(item.label);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <span className="text-[10px] font-mono text-secondary/30 mr-3">{String(idx + 1).padStart(2, '0')}</span>
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-auto pb-4">
                 <Button variant="primary" className="w-full justify-center" icon={ArrowUpRight} href="#contact" onClick={handleHireClick}>
                   Hire Me
                 </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
