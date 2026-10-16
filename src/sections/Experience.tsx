import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { GlassCard } from '@/components/ui/GlassCard';
import { EXPERIENCES } from '@/data/experience';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';

export function Experience() {
  return (
    <section id="experience" className="py-28 relative">
      <div className="section-divider absolute top-0 left-0 right-0" />
      
      <Container>
        <RevealOnScroll>
          <SectionTitle eyebrow="EXPERIENCE" />
        </RevealOnScroll>

        {EXPERIENCES.length === 0 ? (
          <RevealOnScroll delay={0.2}>
            <GlassCard className="p-12 text-center" blur={15}>
              <div className="text-secondary/50 font-mono mb-4 text-4xl">{`{...}`}</div>
              <h3 className="text-xl font-bold text-primary mb-2">Segera Hadir</h3>
              <p className="text-secondary">Section ini lagi diupdate dengan data yang valid.</p>
            </GlassCard>
          </RevealOnScroll>
        ) : (
          <div className="relative pl-8 md:pl-0">
            {/* Timeline Line for Desktop — gradient */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
              <div className="w-full h-full bg-gradient-to-b from-accent-purple/30 via-accent-blue/20 to-transparent" />
            </div>
            
            {/* Timeline Line for Mobile */}
            <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent-purple/30 via-border to-transparent" />

            <div className="flex flex-col gap-14">
              {EXPERIENCES.map((exp, idx) => {
                const isEven = idx % 2 === 0;
                
                return (
                  <RevealOnScroll key={idx} delay={idx * 0.15} className={`relative flex md:justify-between items-center w-full ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    {/* Timeline Dot — glowing */}
                    <div className="absolute left-[-33px] md:left-1/2 md:-translate-x-1/2 z-10">
                      <div className="w-3 h-3 rounded-full bg-accent-purple border-[3px] border-background shadow-[0_0_12px_rgba(120,119,198,0.4)]" />
                    </div>
                    
                    {/* Empty Space for Desktop Alignment */}
                    <div className="hidden md:block w-[45%]" />
                    
                    {/* Card */}
                    <div className="w-full md:w-[45%]">
                      <GlassCard className="p-6 md:p-7 group" hoverLift>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                          <h3 className="text-lg font-bold text-primary">{exp.role}</h3>
                          <span className="text-xs font-medium text-secondary/60 bg-white/[0.03] border border-white/5 px-3 py-1 rounded-full w-fit font-mono">
                            {exp.startDate} — {exp.endDate}
                          </span>
                        </div>
                        <h4 className="text-base text-accent-purple/80 mb-4 font-medium">{exp.company}</h4>
                        <p className="text-secondary/70 text-sm leading-relaxed mb-5">
                          {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map(tech => (
                            <span key={tech} className="text-[10px] text-secondary/50 bg-white/[0.03] border border-white/5 px-2.5 py-1 rounded-md font-mono">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </GlassCard>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
