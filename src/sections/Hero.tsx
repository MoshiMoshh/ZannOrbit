import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import { ArrowUpRight, Download, Globe, Briefcase, Camera, Mail, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';
import { useCursor } from '@/context/CursorContext';
import { motion } from 'framer-motion';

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
  { name: 'Laravel', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg', isRed: true },
  { name: 'React', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', invert: true },
];

const STACK = ['Node.js', 'Laravel', 'Python', 'MySQL', 'MongoDB', 'Supabase', 'Linux', 'Cloudflare'];

const LEAD_TEXT = "Fullstack & Infrastructur, Ngerjain logic backend, ngatur server, install OS dan eksperimen dengan AI agents.";

// Dipisah jadi komponen sendiri: efek ketik ini update state 25x/detik, dan kalau
// statenya di Hero, seluruh subtree Hero ikut di-render ulang tiap huruf.
function TypedLead() {
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTypedText(LEAD_TEXT.slice(0, i));
      if (i >= LEAD_TEXT.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <p className="text-secondary/80 text-base max-w-[420px] mt-4 leading-relaxed min-h-[104px]">
      {typedText}
      <span className="inline-block w-[2px] h-5 ml-0.5 bg-accent-purple animate-pulse align-middle" />
    </p>
  );
}

export function Hero() {
  const { setVariant } = useCursor();
  const headingRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!headingRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      const split = new SplitType(headingRef.current, { types: 'chars,words' });
      
      gsap.from(split.chars, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.02,
        ease: 'power2.out',
        delay: 0.2
      });

      return () => {
        split.revert();
      };
    }
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 dot-pattern opacity-50 pointer-events-none" />
      
      {/* Background glow statis — gradient, bukan blur(150px) yang di-repaint tiap frame */}
      <div className="absolute -top-20 -right-20 w-[600px] h-[600px] -z-10 pointer-events-none bg-[radial-gradient(circle,rgba(120,119,198,0.20),transparent_70%)]" />
      <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] -z-10 pointer-events-none bg-[radial-gradient(circle,rgba(91,141,239,0.16),transparent_70%)]" />

      {/* Social Rail - Apple visionOS Style Glass */}
      <div className="hidden xl:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col gap-6 z-40">
        <GlassCard 
          border={false}
          className="p-3 flex flex-col gap-2 !rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_0_0_1px_rgba(255,255,255,0.05),inset_0_1px_1px_rgba(255,255,255,0.1)] bg-white/[0.03] backdrop-saturate-150" 
          opacity={0}
        >
          {SOCIAL_LINKS.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              aria-label={link.label}
              className="w-10 h-10 relative z-10 flex items-center justify-center rounded-full text-secondary hover:text-primary transition-all duration-300 hover:bg-white/10 group"
              onMouseEnter={() => setVariant('hover')}
              onMouseLeave={() => setVariant('default')}
            >
              <link.icon className="w-[18px] h-[18px] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
            </a>
          ))}
        </GlassCard>
      </div>

      <Container className="max-w-[1400px]">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-10 items-center">
          
          {/* Left Column — Hero Text */}
          <div className="flex flex-col gap-8 lg:col-span-5 lg:pl-12 xl:pl-16">
            
            {/* Status Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="flex items-center gap-2.5 w-fit"
            >
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </div>
              <span className="text-xs font-medium text-secondary tracking-wide">Available for new projects</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-[80px] font-bold leading-[1.05] tracking-tight">
              {/* SplitType cuma di baris pertama: gradient-text pakai background-clip,
                  dan begitu huruf "Zann." dipecah jadi <div>, isinya jadi transparan alias hilang */}
              <span ref={headingRef} className="block text-primary">Hi, I'm</span>
              <span className="block gradient-text">Zann.</span>
            </h1>

            <RevealOnScroll delay={0.4}>
              <h2 className="text-lg md:text-xl font-medium text-secondary">
                Fullstack Developer <span className="text-white/20 mx-2">·</span> <span className="text-secondary/80">ZannVoid Digital</span>
              </h2>
              <TypedLead />
              <p className="text-[11px] md:text-xs text-secondary/60 mt-4 tracking-wide leading-relaxed max-w-[420px]">
                {STACK.join(' · ')}
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.5} className="flex flex-wrap items-center gap-4 mt-1">
              <Button variant="primary" icon={ArrowUpRight} magnetic>
                View My Work
              </Button>
              <Button variant="outline" icon={Download} href="/cv/CV_Bendzanu_Kamagifi.pdf" download="CV_Bendzanu_Kamagifi.pdf" magnetic>
                Download CV
              </Button>
            </RevealOnScroll>
          </div>

          {/* Right Column — Bento-style Cards */}
          <div className="relative lg:col-span-7 flex flex-col gap-5 mt-8 lg:mt-0 w-full">
            <RevealOnScroll y={30} duration={0.8} className="w-full flex flex-col gap-5">
              
              {/* Top Row: Statement Card + Available Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-5">
                {/* Statement Card */}
                <GlassCard className="sm:col-span-3 p-7 flex flex-col justify-center" opacity={0.03}>
                  <h3 className="text-xl md:text-2xl text-secondary leading-relaxed">
                    Building digital<br/>
                    experiences with<br/>
                    <span className="font-bold text-primary">clean code</span> and<br/>
                    <span className="font-bold gradient-text">great design.</span>
                  </h3>
                </GlassCard>

                {/* Available Badge Card */}
                <motion.div 
                  className="sm:col-span-2"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <GlassCard className="p-6 h-full flex flex-col justify-between" opacity={0.04}>
                    <div className="w-10 h-10 rounded-xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center mb-4">
                      <Sparkles className="w-5 h-5 text-accent-purple" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-primary mb-2 leading-tight">Open to<br/>Collaborate</div>
                      <div className="text-xs text-secondary/70">Freelance & Full-time</div>
                    </div>
                  </GlassCard>
                </motion.div>
              </div>

              {/* Bottom Row: Code Editor + Tech Stack */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-5">
                {/* Code Editor Card */}
                <motion.div 
                  className="sm:col-span-3"
                  animate={{ y: ["0%", "-1%", "0%"] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <GlassCard className="rounded-xl overflow-hidden shadow-2xl" opacity={0.04}>
                    {/* Window Chrome */}
                    <div className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.02] border-b border-white/5">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                      </div>
                      <div className="flex-1 text-center">
                        <span className="text-[10px] text-secondary/40 font-mono">Home.tsx</span>
                      </div>
                    </div>
                    {/* Code Content */}
                    <div className="p-4 font-mono text-[11px] leading-[1.9] bg-[#0A0A0A]/60 text-secondary/80 overflow-x-auto">
                      <div className="flex min-w-max">
                        <div className="text-secondary/30 text-right pr-4 select-none flex flex-col gap-0.5">
                          {[...Array(10)].map((_, i) => <span key={i}>{i+1}</span>)}
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <div><span className="text-purple-400">import</span> React <span className="text-purple-400">from</span> <span className="text-green-400">'react'</span>;</div>
                          <div><span className="text-purple-400">import</span> {'{'} <span className="text-blue-400">motion</span> {'}'} <span className="text-purple-400">from</span> <span className="text-green-400">'framer-motion'</span>;</div>
                          <br/>
                          <div><span className="text-purple-400">const</span> <span className="text-blue-400">Home</span> = () {`=>`} {'{'}</div>
                          <div className="pl-4"><span className="text-purple-400">return</span> (</div>
                          <div className="pl-8"><span className="text-secondary">{'<'}</span><span className="text-blue-400">motion.div</span></div>
                          <div className="pl-12">animate<span className="text-secondary">{`={{ opacity: 1 }}`}</span></div>
                          <div className="pl-8"><span className="text-secondary">{'>'}</span></div>
                          <div className="pl-12 text-accent-purple">Hello, World.</div>
                          <div><span className="text-purple-400">export default</span> <span className="text-blue-400">Home</span>;</div>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>

                {/* Tech Stack Card */}
                <GlassCard className="sm:col-span-2 p-5" opacity={0.03}>
                  <div className="text-[9px] font-bold tracking-[0.15em] text-secondary/60 uppercase mb-4">
                    Tech Stack
                  </div>
                  <div className="grid grid-cols-4 gap-x-2 gap-y-3">
                    {TECH_ICONS.map((tech) => (
                      <div key={tech.name} className="flex flex-col items-center gap-1.5 group cursor-default">
                        <div className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center transition-all duration-300 group-hover:bg-white/[0.06] group-hover:scale-110 group-hover:border-white/10">
                          <img 
                            src={tech.url} 
                            alt={tech.name} 
                            className={`w-5 h-5 object-contain ${tech.invert ? 'brightness-0 invert opacity-70' : ''} ${tech.isRed ? 'brightness-0 invert sepia saturate-[5000%] hue-rotate-[-20deg]' : ''}`} 
                          />
                        </div>
                        <span className="text-[8px] text-secondary/50 font-medium group-hover:text-secondary transition-colors">{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>

            </RevealOnScroll>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] uppercase tracking-[0.25em] text-secondary font-medium">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center pt-1.5">
            <motion.div 
              animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-1 rounded-full bg-white/40"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
