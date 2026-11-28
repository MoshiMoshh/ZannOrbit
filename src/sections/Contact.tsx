import { ArrowUpRight, Mail, MapPin, Briefcase } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'zannthemida@gmail.com', href: 'mailto:zannthemida@gmail.com' },
  { icon: MapPin, label: 'Location', value: 'Indonesia' },
  { icon: Briefcase, label: 'Availability', value: 'Open for PKL' },
];

export function Contact() {
  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(600px,100vw)] h-[280px] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(232,178,76,0.08),transparent_70%)]"
      />

      <Container>
        <RevealOnScroll variant="scale-up">
          <GlassCard className="p-10 md:p-14 lg:p-16 relative overflow-hidden" opacity={0.03}>
            <div className="flex flex-col items-center text-center gap-10 relative z-10">
              <div>
                <div className="w-14 h-[2px] bg-accent rounded-full mx-auto mb-6" />
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary tracking-tight leading-tight mb-4">
                  Open for PKL
                  <br />
                  <span className="font-blackletter font-normal text-5xl md:text-6xl lg:text-7xl tracking-normal gradient-text">
                    together
                  </span>
                </h2>
                <p className="text-secondary text-base max-w-md mx-auto">
                  Ada project atau ide? Langsung hubungi aja, selalu terbuka buat diskusi.
                </p>
              </div>

              <RevealOnScroll variant="cascade" stagger={0.09} className="flex flex-col md:flex-row gap-3 w-full max-w-lg">
                {CONTACT_INFO.map((info) => {
                  const inner = (
                    <GlassCard className="px-5 py-4 text-center h-full" hoverLift={Boolean(info.href)}>
                      <info.icon className="w-4 h-4 text-accent mx-auto mb-2" />
                      <div className="text-[10px] text-secondary uppercase tracking-wider mb-1">{info.label}</div>
                      <div className="text-xs font-medium text-primary">{info.value}</div>
                    </GlassCard>
                  );

                  return info.href ? (
                    <a key={info.label} href={info.href} className="flex-1 block">
                      {inner}
                    </a>
                  ) : (
                    <div key={info.label} className="flex-1">
                      {inner}
                    </div>
                  );
                })}
              </RevealOnScroll>

              <Button variant="primary" size="lg" icon={ArrowUpRight} magnetic href="mailto:zannthemida@gmail.com">
                CONTACT ME
              </Button>
            </div>
          </GlassCard>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
