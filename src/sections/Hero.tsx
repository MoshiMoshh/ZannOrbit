import { useEffect, useRef } from 'react';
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
  { icon: Mail, href: 'mailto:zannthemida@gmail.com', label: 'Email' },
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

const STAR_ORBIT_PATH =
  "path('M 38 140 C -14 112, 26 36, 178 15 C 278 1, 344 14, 382 42')";

function TypedLead() {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    el.textContent = '';
    let i = 0;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        i++;
        el.textContent = LEAD_TEXT.slice(0, i);
        if (i >= LEAD_TEXT.length && intervalId) clearInterval(intervalId);
      }, 32);
    }, 380);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  return (
    <p className="text-secondary text-base max-w-[420px] mt-4 leading-relaxed min-h-[104px]">
      <span ref={textRef} />
      <span className="inline-block w-[2px] h-5 ml-0.5 bg-accent animate-pulse align-middle" />
    </p>
  );
}

export function Hero() {
  const { setVariant } = useCursor();
  const headingWrapRef = useRef<HTMLHeadingElement>(null);
  const orbitSvgRef = useRef<SVGSVGElement>(null);
  const starGroupRef = useRef<SVGGElement>(null);
  const starGlintRef = useRef<SVGGElement>(null);
  const isOrbitReadyRef = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleEmblemEnter = () => {
    if (!isOrbitReadyRef.current || !starGlintRef.current) return;
    const glint = starGlintRef.current;
    const gAnim = waapi.animate(glint, {
      scale: [1, 1.24, 1],
      rotate: ['0deg', '20deg', '0deg'],
      duration: 520,
      ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
      persist: false,
    });
    gAnim.then(() => {
      gAnim.cancel();
    });
  };

  useEffect(() => {
    const activeAnims: Array<{ cancel: () => unknown }> = [];

    // Curtain mask reveal baris demi baris untuk H1 Hero
    if (headingWrapRef.current) {
      const lines = headingWrapRef.current.querySelectorAll<HTMLElement>('[data-hero-line]');
      if (lines.length > 0) {
        const hAnim = waapi.animate(lines, {
          opacity: [0, 1],
          clipPath: ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'],
          translate: ['0 22px', '0 0px'],
          duration: 780,
          delay: stagger(130, { start: 80 }),
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          persist: false,
        });
        activeAnims.push(hAnim);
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

    if (orbitSvgRef.current) {
      const orbitPaths = orbitSvgRef.current.querySelectorAll<SVGPathElement>('[data-orbit-path]');
      if (orbitPaths.length > 0) {
        const pAnim = waapi.animate(orbitPaths, {
          strokeDashoffset: [1, 0],
          duration: 1050,
          delay: stagger(110, { start: 90 }),
          ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
          persist: false,
        });
        activeAnims.push(pAnim);
        pAnim.then(() => {
          pAnim.cancel();
          orbitPaths.forEach((p) => {
            p.style.strokeDashoffset = '0';
          });
        });
      }
    }

    if (starGroupRef.current) {
      const star = starGroupRef.current;
      const starAnim = waapi.animate(star, {
        offsetDistance: ['0%', '100%'],
        opacity: [0, 1],
        scale: [0.3, 1],
        rotate: ['-140deg', '0deg'],
        duration: 1250,
        delay: 110,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        persist: false,
      });
      activeAnims.push(starAnim);
      starAnim.then(() => {
        starAnim.cancel();
        star.style.offsetDistance = '100%';
        star.style.opacity = '1';
        star.style.scale = '1';
        star.style.rotate = '0deg';
        isOrbitReadyRef.current = true;
      });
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
    return () => {
      activeAnims.forEach((a) => a.cancel());
    };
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
          {SOCIAL_LINKS.map((link, idx) => {
            const isExternal = /^https?:\/\//i.test(link.href);
            return (
              <a
                key={idx}
                href={link.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={link.label}
                className="w-10 h-10 relative z-10 flex items-center justify-center rounded-full text-secondary hover:text-primary transition-colors duration-200 hover:bg-white/10 group"
                onMouseEnter={() => setVariant('hover')}
                onMouseLeave={() => setVariant('default')}
              >
                <link.icon className="w-[18px] h-[18px] transition-transform duration-200 group-hover:scale-110" strokeWidth={1.5} />
              </a>
            );
          })}
        </GlassCard>
      </div>

      <Container className="max-w-[1400px]">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-10 items-center">
          {/* Left Column — Hero Text */}
          <div className="flex flex-col gap-8 lg:col-span-5 lg:pl-12 xl:pl-16 min-w-0">
            <div
              onMouseEnter={handleEmblemEnter}
              className="relative inline-block w-fit min-w-[275px] md:min-w-[330px] lg:min-w-[365px] px-7 py-6 pr-12 md:px-9 md:py-7 md:pr-14 select-none"
            >
              <svg
                ref={orbitSvgRef}
                aria-hidden="true"
                viewBox="0 0 430 215"
                fill="none"
                className="pointer-events-none absolute -inset-x-4 -inset-y-2 w-[calc(100%+32px)] h-[calc(100%+16px)] overflow-visible"
              >
                {/* Lengkungan orbit atas (mengelilingi kiri Z sampai ke dekat bintang) */}
                <path
                  data-orbit-path
                  pathLength={1}
                  style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
                  d="M 48 144 C -10 124, 18 42, 174 16 C 276 -1, 348 12, 348 36 C 348 44, 340 49, 332 51"
                  stroke="#e8b24c"
                  strokeOpacity="0.82"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />

                {/* Swoop tengah di bawah "Hi, I'm" yang mengait ke atas huruf n */}
                <path
                  data-orbit-path
                  pathLength={1}
                  style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
                  d="M 168 82 C 216 88, 290 52, 340 58 C 358 60, 352 80, 318 98"
                  stroke="#f2f2f3"
                  strokeOpacity="0.38"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Lengkungan ganda bawah penyangga "Zann." sesuai referensi */}
                <path
                  data-orbit-path
                  pathLength={1}
                  style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
                  d="M 42 150 C 18 164, 24 192, 62 192 C 78 192, 92 186, 102 180 C 124 200, 212 192, 294 168 C 328 158, 352 158, 366 165"
                  stroke="#e8b24c"
                  strokeOpacity="0.68"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* Bintang 4 sudut yang bergerak sepanjang orbit menuju (382, 42) via GPU motion-path */}
                <g
                  ref={starGroupRef}
                  style={{
                    offsetPath: STAR_ORBIT_PATH,
                    offsetDistance: '0%',
                    offsetRotate: '0deg',
                    opacity: 0,
                  }}
                >
                  <g ref={starGlintRef}>
                    <path
                      d="M 0 -32 C 2.2 -8, 8 -2.2, 32 0 C 8 2.2, 2.2 8, 0 32 C -2.2 8, -8 2.2, -32 0 C -8 -2.2, -2.2 -8, 0 -32 Z"
                      fill="#e8b24c"
                    />
                  </g>
                </g>
              </svg>

              <h1 ref={headingWrapRef} className="relative z-10 -rotate-[4deg]">
                <span
                  data-hero-line
                  className="block font-display text-[26px] md:text-[34px] lg:text-[38px] leading-none text-primary pl-14 md:pl-20 mb-2 tracking-normal"
                >
                  Hi, I'm
                </span>
                <span
                  data-hero-line
                  className="block font-display text-[64px] md:text-[82px] lg:text-[96px] leading-[0.88] text-primary pr-3 tracking-normal"
                >
                  Zann<span className="text-accent">.</span>
                </span>
              </h1>
            </div>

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
                  <div className="p-7 md:p-9 flex items-center">
                    <h3 className="text-2xl md:text-[28px] text-secondary leading-snug">
                      Building digital experiences with{' '}
                      <span className="font-semibold text-primary underline decoration-accent/80 decoration-2 underline-offset-[6px]">
                        clean code
                      </span>{' '}
                      and{' '}
                      <span className="font-semibold text-primary underline decoration-accent/80 decoration-2 underline-offset-[6px]">
                        great design.
                      </span>
                    </h3>
                  </div>
                  <dl className="border-t sm:border-t-0 sm:border-l border-border p-7 flex flex-col gap-5 text-sm">
                    <div>
                      <dt className="text-xs text-secondary mb-1">Status</dt>
                      <dd className="font-semibold text-primary">Open for PKL</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-secondary mb-1">Program</dt>
                      <dd className="text-primary">PKL (Praktik Kerja Lapangan)</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-secondary mb-1">Basis</dt>
                      <dd className="text-primary">Indonesia</dd>
                    </div>
                  </dl>
                </div>

                {/* Baris 2: file config bergaya dark macOS window */}
                <figure className="border-t border-border bg-[#0c0c0e]">
                  <figcaption className="grid grid-cols-3 items-center px-5 py-3 border-b border-border bg-[#141417] text-xs font-mono">
                    <div className="flex items-center gap-2" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                    </div>
                    <span className="text-center font-medium text-primary/90 truncate">zann.config.ts</span>
                    <span className="text-right text-secondary">TypeScript</span>
                  </figcaption>
                  <div className="p-5 font-mono text-[12px] md:text-[13px] leading-[1.85] text-secondary overflow-x-auto whitespace-pre">
                    <div className="flex min-w-max">
                      <div aria-hidden="true" className="pr-5 text-right text-secondary/45 select-none">
                        <div>1</div>
                        <div>2</div>
                        <div>3</div>
                        <div>4</div>
                        <div>5</div>
                        <div>6</div>
                      </div>
                      <div>
                        <div data-code-line>
                          <span className="text-[#c678dd]">export const</span>{' '}
                          <span className="text-[#61afef]">zann</span>{' '}
                          <span className="text-[#56b6c2]">=</span> {'{'}
                        </div>
                        <div data-code-line>
                          {'  '}<span className="text-[#e06c75]">role</span>:{' '}
                          <span className="text-[#98c379]">{"'Fullstack Developer'"}</span>,
                        </div>
                        <div data-code-line>
                          {'  '}<span className="text-[#e06c75]">studio</span>:{' '}
                          <span className="text-[#98c379]">{"'ZannVoid Digital'"}</span>,
                        </div>
                        <div data-code-line>
                          {'  '}<span className="text-[#e06c75]">focus</span>: [
                          <span className="text-[#98c379]">{"'backend'"}</span>,{' '}
                          <span className="text-[#98c379]">{"'server'"}</span>,{' '}
                          <span className="text-[#98c379]">{"'automation'"}</span>],
                        </div>
                        <div data-code-line>
                          {'  '}<span className="text-[#e06c75]">status</span>:{' '}
                          <span className="text-[#98c379]">{"'open for PKL'"}</span>,
                        </div>
                        <div data-code-line>{'};'}</div>
                      </div>
                    </div>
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
                          decoding="async"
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
