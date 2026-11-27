import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SKILLS } from '@/data/skills';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    countersRef.current.forEach((counter, idx) => {
      if (!counter) return;
      const targetValue = SKILLS[idx].percentage;
      
      gsap.fromTo(counter, 
        { innerHTML: 0 }, 
        {
          innerHTML: targetValue,
          duration: 1.2,
          ease: 'power1.out',
          snap: { innerHTML: 1 },
          onUpdate: function() {
            counter.innerHTML = Math.round(this.targets()[0].innerHTML) + '%';
          },
          scrollTrigger: {
            trigger: counter,
            start: 'top 85%',
          }
        }
      );
    });
  }, []);

  const STATS = [
    { value: '5+', label: 'Years Experience' },
    { value: '100+', label: 'Projects Completed' },
    { value: '30+', label: 'Happy Clients' },
  ];

  return (
    <section id="about" className="py-28 relative">
      {/* Section top divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />
      
      <Container>
        <div className="flex flex-col gap-28">
          
          {/* About Panel */}
          <RevealOnScroll>
            <SectionTitle eyebrow="ABOUT ME" className="mb-12" />
            
            <div className="grid lg:grid-cols-12 gap-10">
              {/* Photo Column */}
              <div className="lg:col-span-4">
                <div className="relative group">
                  <div className="w-full aspect-[3/4] rounded-2xl bg-surface/80 border border-border overflow-hidden relative shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
                    <img 
                      src="/images/zann-portrait.jpg" 
                      alt="Bendzanu Kamagifi" 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                  </div>
                  {/* Decorative accent */}
                  <div className="absolute -bottom-3 -right-3 w-24 h-24 border border-accent-purple/20 rounded-2xl -z-10" />
                </div>
              </div>

              {/* Text + Stats Column */}
              <div className="lg:col-span-8 flex flex-col justify-center">
                <p className="text-secondary text-base lg:text-lg leading-[1.8] mb-10 max-w-2xl">
                  Bendzanu Kamagifi — pengembang perangkat lunak dan administrator server dari SMKS Bhakti Insani Bogor (XI PPLG) yang berfokus pada efisiensi sistem dan automasi. Core expertise saya mencakup backend development (Node.js, Laravel, Python) serta manajemen infrastruktur server (Linux, Windows RDP, DNS Cloudflare, dan SOCKS5 Proxies). Saya tidak sekadar menulis kode untuk aplikasi CRUD; saya mengeksplorasi automasi tingkat lanjut, mulai dari skrip bot kompleks (whiskeysockets/baileys), mobile UI automation, hingga integrasi autonomous AI agents ke dalam workflow sistem. Dengan jam terbang dalam mengelola database (MySQL, MongoDB, Supabase) dan infrastruktur ZannVoid Digital, saya menargetkan peluang Praktik Kerja Lapangan (PKL) kedepannya untuk membawa insting engineering ini ke ekosistem kerja profesional.
                </p>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4">
                  {STATS.map((stat, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1, duration: 0.5 }}
                    >
                      <GlassCard className="px-5 py-5 text-center">
                        <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                        <div className="text-[10px] md:text-xs text-secondary/60 uppercase tracking-wider">{stat.label}</div>
                      </GlassCard>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Skills Panel — section#skills di luar RevealOnScroll: transform reveal
              bikin posisinya bergeser 40px saat diukur, jadi anchor-nya meleset */}
          <section id="skills">
            <RevealOnScroll delay={0.2}>
              <SectionTitle eyebrow="MY SKILLS" className="mb-12" />
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {SKILLS.map((skill, idx) => (
                  <GlassCard key={skill.name} className="p-5 group" hoverLift>
                    <div className="flex items-center gap-4 mb-4">
                      {/* Icon */}
                      <div className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center shrink-0">
                        <skill.icon className="w-4 h-4 text-secondary group-hover:text-accent-purple transition-colors" />
                      </div>
                      
                      <div className="flex-1 flex justify-between items-center">
                        <span className="font-medium text-primary text-sm">{skill.name}</span>
                        <span 
                          ref={(el) => { countersRef.current[idx] = el; }}
                          className="text-xs font-bold text-secondary/70 font-mono"
                        >
                          {skill.percentage}%
                        </span>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full rounded-full relative"
                        style={{ 
                          width: `${skill.percentage}%`,
                          background: 'linear-gradient(90deg, rgba(120,119,198,0.4), rgba(91,141,239,0.6))'
                        }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
                      >
                        <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-r from-transparent to-white/30 rounded-full" />
                      </motion.div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </RevealOnScroll>
          </section>
          
        </div>
      </Container>
    </section>
  );
}
