import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TOKENS } from '@/constants/tokens';
import { Magnetic } from '@/components/animation/Magnetic';
import { motion, AnimatePresence } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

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

  useEffect(() => {
    if (!navRef.current) return;

    // Setup intersection observer for active states
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const item = NAV_ITEMS.find((nav) => nav.href === `#${id}`);
            if (item) setActiveItem(item.label);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );

    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));

    const handleScroll = () => {
      if (window.scrollY > 50) {
        navRef.current?.classList.add('nav-scrolled');
      } else {
        navRef.current?.classList.remove('nav-scrolled');
      }

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 50) {
        setActiveItem('Contact');
      }
    };

    // Initial check
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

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
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${TOKENS.colors.border}`,
          transition: 'max-width 0.6s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.6s cubic-bezier(0.16, 1, 0.3, 1), padding 0.6s cubic-bezier(0.16, 1, 0.3, 1), top 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-radius 0.6s cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <style>{`
          .nav-scrolled {
            max-width: 720px !important;
            background-color: rgba(10, 10, 11, 0.85) !important;
            backdrop-filter: blur(30px) !important;
            -webkit-backdrop-filter: blur(30px) !important;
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
                  {activeItem === item.label && (
                    <motion.div
                      layoutId="navbar-active-dot"
                      className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent-purple rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              </Magnetic>
            ))}
          </div>

          <div className="hidden sm:block">
            <Button variant="primary" size="sm" icon={ArrowUpRight} magnetic>
              HIRE ME
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden p-2 text-secondary hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open mobile menu"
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
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-background/98 backdrop-blur-xl border-l border-white/5 z-[100] p-8 flex flex-col lg:hidden"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="text-lg font-bold text-primary">Zann<span className="text-accent-purple">.</span></span>
                <button
                  className="p-2 text-secondary hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close mobile menu"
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
                 <Button variant="primary" className="w-full justify-center" icon={ArrowUpRight}>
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
