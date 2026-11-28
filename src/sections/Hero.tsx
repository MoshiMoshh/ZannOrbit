import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, Globe, Briefcase, Camera, Mail } from 'lucide-react';
import { waapi } from 'animejs/waapi';
import { stagger } from 'animejs/utils';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';
import { useCursor } from '@/context/CursorContext';

const SOCIAL_LINKS = [
  { icon: Globe, href: 'https://github.com/MoshiMoshh', label: 'GitHub' },
  { icon: Briefcase, href: 'https://linkedin.com/in/bendzanukamagifi', label: 'LinkedIn' },
  { icon: Camera, href: 'https://instagram.com/zannvoid', label: 'Instagram' },
  { icon: Mail, href: 'mailto:contact@zannvoid.my.id', label: 'Email' },
];

const TECH_ICONS = [
  { name: 'HTML', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'TypeScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'PHP', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'Laravel', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
  { name: 'React', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js', url: 'https://cdn.simpleicons.org/nextdotjs/ffffff' },
];

const STACK = ['Node.js', 'Laravel', 'Python', 'MySQL', 'MongoDB', 'Supabase', 'Linux', 'Cloudflare'];

const LEAD_TEXT =
  'Fullstack & Infrastructur, Ngerjain logic backend, ngatur server, install OS dan eksperimen dengan AI agents.';

function TypedLead() {
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTypedText(LEAD_TEXT.slice(0, i));
      if (i >= LEAD_TEXT.length) clearInterval(interval);
    }, 34);
    return () => clearInterval(interval);
  }, []);

  return (
    <p className="text-secondary text-base max-w-[420px] mt-4 leading-relaxed min-h-[104px]">
      {typedText}
      <span className="inline-block w-[2px] h-5 ml-0.5 bg-amber-400 animate-pulse align-middle" />
    </p>
  );
}

export function Hero() {
  const { setVariant } = useCursor();
  const headingWrapRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Curtain mask reveal baris demi baris untuk H1 Hero
    if (headingWrapRef.current) {
      const lines = headingWrapRef.current.querySelectorAll<HTMLElement>('[data-hero-line]');
      if (lines.length > 0) {
        const hAnim = waapi.animate(lines, {
          opacity: [0, 1],
          clipPath: ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'],
          translate: ['0 28px', '0 0px'],
          duration: 820,
          delay: stagger(140, { start: 120 }),
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          persist: false,
        });
        hAnim.then(() => {
          hAnim.cancel();
          lines.forEach((el) => {
            el.style.opacity = '';
            el.style.clipPath = '';
            el.style.translate = '';
          });
        });
      }
    }

    // Stagger baris kode zann.config.ts & ikon stack harian di panel kanan
    if (panelRef.current) {
      const codeLines = panelRef.current.querySelectorAll<HTMLElement>('[data-code-line]');
      const stackChips = panelRef.current.querySelectorAll<HTMLElement>('[data-stack-chip]');

      if (codeLines.length > 0) {
        const cAnim = waapi.animate(codeLines, {
          opacity: [0, 1],
          translate: ['-14px 0', '0px 0'],
          duration: 520,
          delay: stagger(65, { start: 320 }),
          ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
          persist: false,
        });
        cAnim.then(() => {
          cAnim.cancel();
          codeLines.forEach((el) => {
            el.style.opacity = '';
            el.style.translate = '';
          });
        });
      }

      if (stackChips.length > 0) {
        const sAnim = waapi.animate(stackChips, {
          opacity: [0, 1],
          scale: [0.78, 1],
          translate: ['0 10px', '0 0px'],
          duration: 480,
          delay: stagger(45, { start: 520 }),
          ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
          persist: false,
        });
        sAnim.then(() => {
          sAnim.cancel();
          stackChips.forEach((el) => {
            el.style.opacity = '';
            el.style.scale = '';
            el.style.translate = '';
          });
        });
      }
    }
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* Social Rail Desktop */}
      <div className="hidden xl:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col gap-6 z-40">
        <GlassCard
          border={false}
          className="p-3 flex flex-col gap-2 !rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_0_0_1px_rgba(255,255,255,0.06)] bg-white/[0.03]"
          opacity={0}
        >
          {SOCIAL_LINKS.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              aria-label={link.label}
              className="w-10 h-10 relative z-10 flex items-center justify-center rounded-full text-secondary hover:text-primary transition-colors duration-200 hover:bg-white/10 group"
              onMouseEnter={() => setVariant('hover')}
              onMouseLeave={() => setVariant('default')}
            >
              <link.icon className="w-[18px] h-[18px] transition-transform duration-200 group-hover:scale-110" strokeWidth={1.5} />
            </a>
          ))}
        </GlassCard>
      </div>

      <Container className="max-w-[1400px]">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-10 items-center">
          {/* Left Column — Hero Text */}
          <div className="flex flex-col gap-8 lg:col-span-5 lg:pl-12 xl:pl-16 min-w-0">
            <h1
              ref={headingWrapRef}
              className="font-display font-normal text-5xl md:text-6xl lg:text-[84px] leading-[1.08] tracking-normal"
            >
              <span data-hero-line className="block text-primary">
                Hi, I'm
              </span>
              <span data-hero-line className="block gradient-text">
                Zann.
              </span>
            </h1>

            <RevealOnScroll variant="fade-up" delay={0.28}>
              <h2 className="text-lg md:text-xl font-medium text-secondary">
                Fullstack Developer <span className="text-white/25 mx-2">·</span>{' '}
                <span className="text-primary/85">ZannVoid Digital</span>
              </h2>
              <TypedLead />
              <p className="text-xs text-secondary mt-4 tracking-wide leading-relaxed max-w-[420px]">
                {STACK.join(' · ')}
              </p>
            </RevealOnScroll>

            <RevealOnScroll variant="scale-up" delay={0.38} stagger={0.1} className="flex flex-wrap items-center gap-4 mt-1">
              <Button variant="primary" icon={ArrowUpRight} href="#projects" magnetic>
                View My Work
              </Button>
              <Button
                variant="outline"
                icon={Download}
                href="/cv/CV_Bendzanu_Kamagifi.pdf"
                download="CV_Bendzanu_Kamagifi.pdf"
                magnetic
              >
                Download CV
              </Button>
            </RevealOnScroll>
          </div>

          {/* Right Column: satu panel profil (statement, status, config, stack) */}
          <div ref={panelRef} className="relative lg:col-span-7 mt-8 lg:mt-0 w-full min-w-0">
            <RevealOnScroll variant="scale-up" duration={0.75} className="w-full">
              <div className="rounded-[20px] border border-border bg-surface/55 overflow-hidden">
                {/* Baris 1: statement + status */}
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_minmax(0,220px)]">
                  <div className="p-7 md:p-9">
                    <p className="text-xs font-medium text-secondary mb-5">Pendekatan</p>
                    <h3 className="text-2xl md:text-[28px] text-secondary leading-snug">
                      Building digital experiences with{' '}
                      <span className="font-semibold text-primary">clean code</span> and{' '}
                      <span className="font-semibold text-primary underline decoration-amber-400/70 decoration-2 underline-offset-[6px]">
                        great design.
                      </span>
                    </h3>
                  </div>
                  <dl className="border-t sm:border-t-0 sm:border-l border-border p-7 flex flex-col gap-5 text-sm">
                    <div>
                      <dt className="text-xs text-secondary mb-1">Status</dt>
                      <dd className="font-semibold text-primary">Open to collaborate</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-secondary mb-1">Tipe kerja</dt>
                      <dd className="text-primary">Freelance &amp; full-time</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-secondary mb-1">Basis</dt>
                      <dd className="text-primary">Indonesia</dd>
                    </div>
                  </dl>
                </div>

                {/* Baris 2: file config berisi data asli */}
                <figure className="border-t border-border">
                  <figcaption className="flex items-center justify-between px-5 py-2.5 border-b border-border text-xs text-secondary font-mono">
                    <span>zann.config.ts</span>
                    <span>TypeScript</span>
                  </figcaption>
                  <div className="p-5 font-mono text-[12px] md:text-[13px] leading-[1.85] text-secondary overflow-x-auto bg-background/65 whitespace-pre">
                    <div data-code-line>
                      <span className="text-purple-300">export const</span>{' '}
                      <span className="text-amber-300">zann</span> = {'{'}
                    </div>
                    <div data-code-line>
                      {'  '}role: <span className="text-emerald-300">{"'Fullstack Developer'"}</span>,
                    </div>
                    <div data-code-line>
                      {'  '}studio: <span className="text-emerald-300">{"'ZannVoid Digital'"}</span>,
                    </div>
                    <div data-code-line>
                      {'  '}focus: [<span className="text-emerald-300">{"'backend'"}</span>,{' '}
                      <span className="text-emerald-300">{"'server'"}</span>,{' '}
                      <span className="text-emerald-300">{"'automation'"}</span>],
                    </div>
                    <div data-code-line>
                      {'  '}status: <span className="text-emerald-300">{"'open to collaborate'"}</span>,
                    </div>
                    <div data-code-line>{'};'}</div>
                  </div>
                </figure>

                {/* Baris 3: stack harian */}
                <div className="border-t border-border px-5 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <p className="text-xs text-secondary shrink-0 sm:w-24">Stack harian</p>
                  <ul className="grid grid-cols-4 sm:flex sm:flex-wrap gap-x-5 gap-y-3">
                    {TECH_ICONS.map((tech) => (
                      <li
                        key={tech.name}
                        data-stack-chip
                        className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2"
                      >
                        <img
                          src={tech.url}
                          alt=""
                          width={20}
                          height={20}
                          className="w-5 h-5 object-contain"
                        />
                        <span className="text-[11px] sm:text-xs text-secondary">{tech.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </Container>
    </section>
  );
}
