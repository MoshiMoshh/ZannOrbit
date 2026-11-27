import { ArrowUpRight, Mail, MapPin, Briefcase } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';
import { motion } from 'framer-motion';

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'contact@zannvoid.my.id' },
  { icon: MapPin, label: 'Location', value: 'Indonesia' },
  { icon: Briefcase, label: 'Availability', value: 'Freelance / Fulltime' },
];

export function Contact() {
  return (
    <section id="contact" className="py-28 relative">
      <div className="section-divider absolute top-0 left-0 right-0" />

      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{ opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(120,119,198,0.18),transparent_70%)]" 
        />
      </div>
      
      <Container>
        <RevealOnScroll>
          <GlassCard className="p-10 md:p-14 lg:p-16 relative overflow-hidden" opacity={0.03}>
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-accent-purple/5 to-transparent rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex flex-col items-center text-center gap-10 relative z-10">
              
              {/* Heading */}
              <div>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: 60 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="h-[2px] bg-gradient-to-r from-accent-purple to-accent-blue rounded-full mx-auto mb-6"
                />
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary tracking-tight leading-tight mb-4">
                  Let's work<br/>
                  <span className="gradient-text">together</span>
                </h2>
                <p className="text-secondary/70 text-base max-w-md mx-auto">
                  Ada project atau ide? Langsung hubungi aja — gue selalu open buat diskusi.
                </p>
              </div>

              {/* Info Cards Row */}
              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-lg">
                {CONTACT_INFO.map((info, idx) => (
                  <motion.div 
                    key={info.label} 
                    className="flex-1"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <GlassCard className="px-5 py-4 text-center h-full">
                      <info.icon className="w-4 h-4 text-accent-purple/60 mx-auto mb-2" />
                      <div className="text-[10px] text-secondary/50 uppercase tracking-wider mb-1">{info.label}</div>
                      <div className="text-xs font-medium text-primary">{info.value}</div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <Button variant="primary" size="lg" icon={ArrowUpRight} magnetic href="mailto:contact@zannvoid.my.id">
                CONTACT ME
              </Button>
            </div>
          </GlassCard>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
