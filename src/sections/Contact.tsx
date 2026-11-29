import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';

const EMAIL_ADDRESS = 'zannthemida@gmail.com';

const CONTACT_SPECS = [
  {
    label: 'Status Saat Ini',
    value: 'Open for PKL & Project Freelance',
    highlight: true,
  },
  {
    label: 'Institusi',
    value: 'XI PPLG · SMKS Bhakti Insani Bogor',
  },
  {
    label: 'Domisili & Waktu',
    value: 'Bogor, Indonesia · WIB (UTC+7)',
  },
  {
    label: 'Cakupan Kerja',
    value: 'Fullstack Web, Linux VPS, Bot & AI',
  },
];

const DIRECT_CHANNELS = [
  { label: 'GitHub', handle: '@MoshiMoshh', href: 'https://github.com/MoshiMoshh' },
  { label: 'Instagram', handle: '@zannvoid', href: 'https://instagram.com/zannvoid' },
  { label: 'LinkedIn', handle: 'Bendzanu Kamagifi', href: 'https://linkedin.com/in/bendzanukamagifi' },
];

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(680px,100vw)] h-[300px] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(232,178,76,0.08),transparent_70%)]"
      />

      <Container>
        <RevealOnScroll variant="fade-up">
          <GlassCard className="p-6 md:p-12 lg:p-14 relative overflow-hidden" opacity={0.03}>
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start relative z-10">
              {/* Left Column: Editorial Pitch & Direct Actions */}
              <div className="lg:col-span-7 flex flex-col items-start text-left min-w-0">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-border mb-7">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary/90">
                    Open for PKL · Available for Work
                  </span>
                </div>

                <h2 className="text-3xl md:text-5xl lg:text-[56px] font-bold text-primary tracking-tight leading-[1.08] mb-5">
                  Let&apos;s build something
                  <br />
                  <span className="font-blackletter font-normal text-5xl md:text-6xl lg:text-[72px] tracking-normal gradient-text inline-block mt-1">
                    together.
                  </span>
                </h2>

                <p className="text-secondary text-base md:text-lg leading-relaxed max-w-xl mb-9">
                  Ada tawaran tempat PKL, butuh bantuan bangun web dari nol, setup server Linux/Pterodactyl, atau
                  automasi bot? Langsung kirim pesan saja, selalu terbuka buat diskusi.
                </p>

                {/* Interactive Email Bar & Primary CTA */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3.5 w-full md:w-auto">
                  <Button
                    variant="primary"
                    size="lg"
                    icon={ArrowUpRight}
                    magnetic
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="w-full md:w-auto"
                  >
                    Kirim Email
                  </Button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Salin alamat email zannthemida@gmail.com"
                    className="group inline-flex items-center justify-between md:justify-start gap-2.5 px-4 md:px-5 py-4 rounded-full bg-white/[0.03] hover:bg-white/[0.06] border border-border hover:border-accent/40 text-left transition-all duration-200 cursor-pointer active:scale-[0.98] w-full md:w-auto min-w-0"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span className="font-mono text-xs md:text-sm text-primary truncate">
                        {EMAIL_ADDRESS}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-secondary group-hover:text-primary shrink-0">
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                          <span className="text-accent">Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Salin</span>
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </div>

              {/* Right Column: Structured Availability Ledger & Direct Channels */}
              <div className="lg:col-span-5 w-full lg:border-l lg:border-border lg:pl-10 flex flex-col justify-between gap-8 min-w-0">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-secondary mb-4">
                    Informasi &amp; Ketersediaan
                  </div>

                  <dl className="divide-y divide-border border-y border-border">
                    {CONTACT_SPECS.map((spec) => (
                      <div key={spec.label} className="py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-1 md:gap-4">
                        <dt className="text-xs font-mono text-secondary shrink-0">{spec.label}</dt>
                        <dd
                          className={`text-sm font-medium md:text-right ${
                            spec.highlight ? 'text-accent' : 'text-primary'
                          }`}
                        >
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-secondary mb-3">
                    Kanal Langsung
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-2.5">
                    {DIRECT_CHANNELS.map((channel) => (
                      <a
                        key={channel.label}
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-border hover:border-white/20 transition-all duration-200"
                      >
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-secondary">
                            {channel.label}
                          </div>
                          <div className="text-xs font-medium text-primary truncate">
                            {channel.handle}
                          </div>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-secondary group-hover:text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
