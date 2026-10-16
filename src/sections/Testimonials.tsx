import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { GlassCard } from '@/components/ui/GlassCard';
import { TESTIMONIALS } from '@/data/testimonials';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';
import { Quote } from 'lucide-react';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-28 relative">
      <div className="section-divider absolute top-0 left-0 right-0" />
      
      <Container>
        <RevealOnScroll>
          <SectionTitle eyebrow="CLIENT STORIES" />
        </RevealOnScroll>

        {TESTIMONIALS.length === 0 ? (
          <RevealOnScroll delay={0.2}>
            <GlassCard className="p-12 text-center" blur={15}>
              <div className="text-secondary/50 font-mono mb-4 text-4xl">{`{...}`}</div>
              <h3 className="text-xl font-bold text-primary mb-2">Segera Hadir</h3>
              <p className="text-secondary">Testimoni dari klien yang valid akan ditampilkan di sini.</p>
            </GlassCard>
          </RevealOnScroll>
        ) : (
          <RevealOnScroll className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.1}>
            {TESTIMONIALS.map((testimonial, idx) => (
              <GlassCard key={idx} className="p-7 flex flex-col group" hoverLift>
                {/* Quote Icon */}
                <div className="w-9 h-9 rounded-lg bg-accent-purple/[0.08] border border-accent-purple/10 flex items-center justify-center mb-5">
                  <Quote className="w-4 h-4 text-accent-purple/60" />
                </div>
                
                {/* Quote Text */}
                <p className="text-secondary/80 leading-relaxed text-sm flex-1 mb-6">
                  "{testimonial.quote}"
                </p>

                {/* Divider */}
                <div className="h-px bg-white/5 mb-5" />
                
                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-purple/10 border border-accent-purple/15 overflow-hidden flex items-center justify-center">
                    {testimonial.avatar ? (
                      <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-sm font-bold text-accent-purple/80">
                        {testimonial.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-primary text-sm">{testimonial.name}</h4>
                    <p className="text-[11px] text-secondary/50">{testimonial.position} · {testimonial.company}</p>
                  </div>
                  {/* Stars */}
                  <div className="flex gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-3 h-3 fill-amber-400/70" viewBox="0 0 20 20">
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
