import { useRef, PointerEvent } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { Tag } from './Tag';

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export function ProjectCard({
  title,
  category,
  description,
  image,
  techStack,
  githubUrl,
  liveUrl,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const el = cardRef.current;
    const cx = e.clientX;
    const cy = e.clientY;

    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const nx = (cx - rect.left) / rect.width - 0.5;
      const ny = (cy - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-ny * 4).toFixed(2)}deg) rotateY(${(nx * 4).toFixed(2)}deg) translate3d(0, -3px, 0)`;
      rafRef.current = null;
    });
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="h-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      <GlassCard className="h-full flex flex-col group" hoverLift={false}>
        <div className="p-5 pb-3 flex-1">
          <div className="flex items-start justify-between gap-3 mb-3">
            <Tag label={category} />
            <div className="flex items-center gap-2">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Kode sumber ${title}`}
                  className="w-9 h-9 rounded-full bg-white/5 border border-border flex items-center justify-center text-secondary hover:text-primary hover:bg-white/10 transition-colors"
                >
                  <Code2 className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buka ${title}`}
                  className="w-9 h-9 rounded-full bg-white/5 border border-border flex items-center justify-center text-secondary hover:text-primary hover:bg-white/10 transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
            {title}
          </h3>
          <p className="text-secondary text-sm leading-relaxed">{description}</p>
        </div>

        <div className="mx-5 aspect-[16/10] rounded-lg bg-surface/60 border border-border overflow-hidden relative mb-4">
          {image ? (
            <img
              src={image}
              alt={title}
              width={640}
              height={400}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-secondary text-xs bg-surface">
              [Screenshot]
            </div>
          )}
        </div>

        <div className="px-5 pb-5 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-medium text-secondary bg-white/5 border border-border px-2.5 py-1 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
