import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { GlassCard } from '@/components/ui/GlassCard';
import { SERVICES } from '@/data/services';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';

export function Services() {
  return (
    <section id="services" className="py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-transparent pointer-events-none" />
      <div className="section-divider absolute top-0 left-0 right-0" />

      <Container>
        <RevealOnScroll variant="fade-up">
          <SectionTitle eyebrow="SERVICES" className="mb-16" />
        </RevealOnScroll>

        <RevealOnScroll variant="cascade" className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.09}>
          {SERVICES.map((service, idx) => (
            <GlassCard key={service.title} className="p-7 h-full flex flex-col group" hoverLift>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-transparent flex items-center justify-center">
                  <img
                    src={service.image}
                    alt={service.title}
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="w-12 h-12 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <span className="text-xs font-mono text-secondary transition-colors">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="text-lg font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-secondary text-sm leading-relaxed flex-1">{service.description}</p>

              {/* Garis aksen bawah dengan transisi GPU scaleX saat hover */}
              <div className="h-[1px] w-full bg-white/5 mt-6 rounded-full overflow-hidden">
                <div className="h-full w-full origin-left scale-x-35 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-accent/70" />
              </div>
            </GlassCard>
          ))}
        </RevealOnScroll>
      </Container>
    </section>
  );
}
