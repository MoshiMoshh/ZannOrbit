import { Container } from '@/components/ui/Container';
import { Magnetic } from '@/components/animation/Magnetic';
import { Globe, Briefcase, Camera, Mail } from 'lucide-react';

const FOOTER_LINKS = [
  { icon: Globe, href: 'https://github.com/MoshiMoshh', label: 'GitHub' },
  { icon: Briefcase, href: 'https://linkedin.com/in/bendzanukamagifi', label: 'LinkedIn' },
  { icon: Camera, href: 'https://instagram.com/zannvoid', label: 'Instagram' },
  { icon: Mail, href: 'mailto:zannthemida@gmail.com', label: 'Email' },
];

export function Footer() {
  return (
    <footer className="relative py-10">
      <div className="section-divider absolute top-0 left-0 right-0" />
      
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <Magnetic>
            <a href="#home" className="text-lg font-bold tracking-tight text-primary cursor-pointer hover:opacity-80 transition-opacity">
              Zann<span className="text-accent">.</span>
            </a>
          </Magnetic>
          
          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {FOOTER_LINKS.map((link) => {
              const isExternal = /^https?:\/\//i.test(link.href);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={link.label}
                  className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center text-secondary hover:text-primary hover:bg-white/[0.06] transition-all duration-300"
                >
                  <link.icon className="w-4 h-4" strokeWidth={1.5} />
                </a>
              );
            })}
          </div>

          {/* Copyright */}
          <div className="text-[11px] text-secondary/40 font-mono">
            © {new Date().getFullYear()} ZannVoid Digital
          </div>
        </div>
      </Container>
    </footer>
  );
}
