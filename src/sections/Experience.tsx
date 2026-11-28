import { useEffect, useRef } from 'react';
import { waapi } from 'animejs/waapi';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { GlassCard } from '@/components/ui/GlassCard';
import { EXPERIENCES } from '@/data/experience';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';

export function Experience() {
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spine = spineRef.current;
    if (!spine) return;
    spine.style.transform = 'scaleY(0)';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const anim = waapi.animate(spine, {
          scaleY: [0, 1],
          duration: 1100,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          persist: false,
        });
        anim.then(() => {
          anim.cancel();
          spine.style.transform = '';
          spine.style.scale = '';
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(spine);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <Container>
        <RevealOnScroll variant="fade-up">
          <SectionTitle eyebrow="EXPERIENCE" />
        </RevealOnScroll>

        {EXPERIENCES.length === 0 ? (
          <RevealOnScroll variant="scale-up" delay={0.15}>
            <GlassCard className="p-12 text-center">
              <div className="text-secondary font-mono mb-4 text-4xl">{`{...}`}</div>
              <h3 className="text-xl font-bold text-primary mb-2">Segera Hadir</h3>
              <p className="text-secondary">Section ini sedang diperbarui dengan data yang terverifikasi.</p>
            </GlassCard>
          </RevealOnScroll>
        ) : (
          <div className="relative pl-8 md:pl-0">
            {/* Garis timeline tengah yang tumbuh ke bawah saat masuk viewport */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
              <div
                ref={spineRef}
                style={{ transformOrigin: 'top center' }}
                className="w-full h-full bg-gradient-to-b from-amber-400/45 via-emerald-400/30 to-transparent"
              />
            </div>

            <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-amber-400/40 via-border to-transparent" />

            <div className="flex flex-col gap-14">
              {EXPERIENCES.map((exp, idx) => {
                const isEven = idx % 2 === 0;

                return (
                  <div
                    key={idx}
                    className={`relative flex md:justify-between items-center w-full ${isEven ? 'md:flex-row-reverse' : ''}`}
                  >
                    <div className="absolute left-[-33px] md:left-1/2 md:-translate-x-1/2 z-10">
                      <div className="w-3 h-3 rounded-full bg-amber-400 border-[3px] border-background" />
                    </div>

                    <div className="hidden md:block w-[45%]" />

                    {/* Kartu kiri meluncur dari kiri, kartu kanan meluncur dari kanan */}
                    <RevealOnScroll
                      variant={isEven ? 'slide-right' : 'slide-left'}
                      delay={idx * 0.1}
                      className="w-full md:w-[45%]"
                    >
                      <GlassCard className="p-6 md:p-7 group" hoverLift>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                          <h3 className="text-lg font-bold text-primary">{exp.role}</h3>
                          <span className="text-xs font-medium text-secondary bg-white/[0.03] border border-white/5 px-3 py-1 rounded-full w-fit font-mono">
                            {exp.startDate} - {exp.endDate}
                          </span>
                        </div>
                        <h4 className="text-base text-emerald-300 mb-4 font-medium">{exp.company}</h4>
                        <p className="text-secondary text-sm leading-relaxed mb-5">{exp.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] text-secondary bg-white/[0.03] border border-white/5 px-2.5 py-1 rounded-md font-mono"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </GlassCard>
                    </RevealOnScroll>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
