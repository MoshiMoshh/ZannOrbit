import { Quote } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { GlassCard } from '@/components/ui/GlassCard';
import { TESTIMONIALS } from '@/data/testimonials';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-28 relative">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <Container>
        <RevealOnScroll variant="fade-up">
          <SectionTitle eyebrow="CLIENT STORIES" />
        </RevealOnScroll>

        {TESTIMONIALS.length === 0 ? (
          <RevealOnScroll variant="scale-up" delay={0.15}>
            <GlassCard className="p-12 text-center">
              <div className="text-secondary font-mono mb-4 text-4xl">{`{...}`}</div>
              <h3 className="text-xl font-bold text-primary mb-2">Segera Hadir</h3>
              <p className="text-secondary">Testimoni dari klien yang terverifikasi akan ditampilkan di sini.</p>
            </GlassCard>
          </RevealOnScroll>
        ) : (
          <RevealOnScroll variant="mask-up" className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.1}>
            {TESTIMONIALS.map((testimonial, idx) => (
              <GlassCard key={idx} className="p-7 flex flex-col group" hoverLift>
                <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-border flex items-center justify-center mb-5">
                  <Quote className="w-4 h-4 text-accent" />
                </div>

                <p className="text-secondary leading-relaxed text-sm flex-1 mb-6">"{testimonial.quote}"</p>

                <div className="h-px bg-white/5 mb-5" />

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/[0.04] border border-border overflow-hidden flex items-center justify-center">
                    {testimonial.avatar ? (
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        width={40}
                        height={40}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-sm font-bold text-accent">
                        {testimonial.name.replace(/^@/, '').charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-primary text-sm">{testimonial.name}</h4>
                    {(testimonial.position || testimonial.company) && (
                      <p className="text-[11px] text-secondary">
                        {[testimonial.position, testimonial.company].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-0.5" aria-label={`Rating ${testimonial.rating} dari 5`}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-3 h-3 fill-accent" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </GlassCard>
            ))}
          </RevealOnScroll>
        )}
      </Container>
    </section>
  );
}
