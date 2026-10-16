import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { GlassCard } from '@/components/ui/GlassCard';
import { SERVICES } from '@/data/services';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';
import { motion } from 'framer-motion';

export function Services() {
  return (
    <section id="services" className="py-28 relative">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-transparent pointer-events-none" />
      <div className="section-divider absolute top-0 left-0 right-0" />
      
      <Container>
        <RevealOnScroll>
          <SectionTitle eyebrow="SERVICES" className="mb-16" />
        </RevealOnScroll>

        <RevealOnScroll className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.1}>
          {SERVICES.map((service, idx) => (
            <GlassCard key={idx} className="p-7 h-full flex flex-col group" hoverLift blur={10}>
              {/* Number Index */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-11 h-11 rounded-xl bg-accent-purple/[0.08] border border-accent-purple/10 flex items-center justify-center transition-colors group-hover:bg-accent-purple/[0.15] group-hover:border-accent-purple/20">
                  <service.icon className="w-5 h-5 text-accent-purple/80 group-hover:text-accent-purple transition-colors" />
                </div>
                <span className="text-xs font-mono text-secondary/25 group-hover:text-secondary/40 transition-colors">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-primary mb-3 group-hover:gradient-text transition-all">{service.title}</h3>
              <p className="text-secondary/70 text-sm leading-relaxed flex-1">
                {service.description}
              </p>
              
              {/* Bottom accent line */}
              <motion.div 
                className="h-[1px] bg-gradient-to-r from-accent-purple/30 to-transparent mt-6 rounded-full"
                initial={{ width: '0%' }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.08 }}
              />
            </GlassCard>
          ))}
        </RevealOnScroll>
      </Container>
    </section>
  );
}
