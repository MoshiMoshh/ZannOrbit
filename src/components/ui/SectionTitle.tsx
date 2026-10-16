import { Button } from '@/components/ui/Button';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  eyebrow: string;
  action?: { label: string; href: string };
  className?: string;
  centered?: boolean;
}

export function SectionTitle({ eyebrow, action, className = '', centered = false }: SectionTitleProps) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16 ${centered ? 'sm:justify-center' : ''} ${className}`}>
      <div className={centered ? 'text-center' : ''}>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 40 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`h-[2px] bg-gradient-to-r from-accent-purple to-accent-blue mb-4 rounded-full ${centered ? 'mx-auto' : ''}`}
        />
        <h2 className="text-xs md:text-sm font-semibold tracking-[0.2em] text-secondary uppercase">
          {eyebrow}
        </h2>
      </div>
      {action && (
        <Button variant="ghost" href={action.href} icon={ArrowUpRight} iconPosition="right">
          {action.label}
        </Button>
      )}
    </div>
  );
}
