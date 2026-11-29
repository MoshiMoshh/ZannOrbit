import { useEffect, useRef } from 'react';
import { animate } from 'animejs/animation';
import { waapi } from 'animejs/waapi';
import { stagger } from 'animejs/utils';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SKILLS } from '@/data/skills';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';

const STATS = [
  { value: '4+', label: 'Years Coding' },
  { value: '10+', label: 'Clients & Orders' },
  { value: 'XI PPLG', label: 'SMKS Bhakti Insani' },
];

export function About() {
  const skillsSectionRef = useRef<HTMLElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = skillsSectionRef.current;
    if (!section) return;

    const bars = barsRef.current.filter((b): b is HTMLDivElement => b !== null);
    bars.forEach((b) => {
      b.style.transform = 'scaleX(0)';
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        // Progress bar tumbuh halus di GPU menggunakan scaleX (tanpa layout reflow width)
        if (bars.length > 0) {
          const barAnim = waapi.animate(bars, {
            scaleX: [0, 1],
            duration: 950,
            delay: stagger(75),
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            persist: false,
          });
          barAnim.then(() => {
            barAnim.cancel();
            bars.forEach((b) => {
              b.style.transform = '';
              b.style.scale = '';
            });
          });
        }

        // Counter angka persentase dianimasikan ringan via animejs
        countersRef.current.forEach((counter, idx) => {
          if (!counter) return;
          const state = { val: 0 };
          animate(state, {
            val: SKILLS[idx].percentage,
            duration: 1050,
            delay: idx * 75,
            ease: 'outQuart',
            onUpdate: () => {
              counter.textContent = `${Math.round(state.val)}%`;
            },
          });
        });
      },
      { threshold: 0.18 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-28 relative">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <Container>
        <div className="flex flex-col gap-28">
          {/* About Panel: foto masuk dari kiri, narasi & statistik masuk dari kanan */}
          <div>
            <RevealOnScroll variant="fade-up">
              <SectionTitle eyebrow="ABOUT ME" className="mb-12" />
            </RevealOnScroll>

            <div className="grid lg:grid-cols-12 gap-10">
              {/* Photo Column */}
              <RevealOnScroll variant="slide-right" duration={0.85} className="lg:col-span-4">
                <div className="relative group">
                  <div className="w-full aspect-[3/4] rounded-2xl bg-surface/80 border border-border overflow-hidden relative shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
                    <img
                      src="/images/zann-portrait.jpg"
                      alt="Bendzanu Kamagifi"
                      width={600}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover grayscale hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                  </div>
                  <div className="absolute -bottom-3 -right-3 w-24 h-24 border border-accent/25 rounded-2xl -z-10" />
                </div>
              </RevealOnScroll>

              {/* Text + Stats Column */}
              <div className="lg:col-span-8 flex flex-col justify-center">
                <RevealOnScroll variant="slide-left" duration={0.8}>
                  <p className="text-secondary text-base lg:text-lg leading-[1.8] mb-10 max-w-2xl">
                    Bendzanu Kamagifi, pengembang perangkat lunak dan administrator server dari SMKS Bhakti Insani Bogor (XI PPLG) yang berfokus pada efisiensi sistem dan automasi. Core expertise saya mencakup backend development (Node.js, Laravel, Python) serta manajemen infrastruktur server (Linux, Windows RDP, DNS Cloudflare, dan SOCKS5 Proxies). Saya tidak sekadar menulis kode untuk aplikasi CRUD; saya mengeksplorasi automasi tingkat lanjut, mulai dari skrip bot kompleks (whiskeysockets/baileys), mobile UI automation, hingga integrasi autonomous AI agents ke dalam workflow sistem. Dengan jam terbang dalam mengelola database (MySQL, MongoDB, Supabase) dan infrastruktur ZannVoid Digital, saya menargetkan peluang Praktik Kerja Lapangan (PKL) kedepannya untuk membawa insting engineering ini ke ekosistem kerja profesional.
                  </p>
                </RevealOnScroll>

                {/* Stats Row */}
                <RevealOnScroll variant="scale-up" stagger={0.1} className="grid grid-cols-3 gap-4">
                  {STATS.map((stat, idx) => (
                    <GlassCard key={idx} className="px-5 py-5 text-center" hoverLift>
                      <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                      <div className="text-[10px] md:text-xs text-secondary uppercase tracking-wider">{stat.label}</div>
                    </GlassCard>
                  ))}
                </RevealOnScroll>
              </div>
            </div>
          </div>

          {/* Skills Panel */}
          <section id="skills" ref={skillsSectionRef} className="font-geist">
            <RevealOnScroll variant="fade-up">
              <SectionTitle eyebrow="MY SKILLS" className="mb-12" />
            </RevealOnScroll>

            <RevealOnScroll variant="cascade" stagger={0.07} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SKILLS.map((skill, idx) => (
                <GlassCard key={skill.name} className="p-5 group" hoverLift>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-transparent flex items-center justify-center shrink-0">
                      <img
                        src={skill.image}
                        alt={skill.name}
                        width={28}
                        height={28}
                        loading="lazy"
                        decoding="async"
                        className="w-7 h-7 object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    <div className="flex-1 flex justify-between items-center">
                      <span className="font-medium text-primary text-sm">{skill.name}</span>
                      <span
                        ref={(el) => {
                          countersRef.current[idx] = el;
                        }}
                        className="text-xs font-bold text-secondary font-mono"
                      >
                        {skill.percentage}%
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar berbasis GPU scaleX */}
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      ref={(el) => {
                        barsRef.current[idx] = el;
                      }}
                      style={{
                        width: `${skill.percentage}%`,
                        transformOrigin: 'left center',
                        background: 'linear-gradient(90deg, rgba(242,242,243,0.45), rgba(232,178,76,0.9))',
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                </GlassCard>
              ))}
            </RevealOnScroll>
          </section>
        </div>
      </Container>
    </section>
  );
}
