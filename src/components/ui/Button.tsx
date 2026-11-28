import { ReactNode, useRef, PointerEvent } from 'react';
import { LucideIcon } from 'lucide-react';
import { waapi } from 'animejs/waapi';

interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  magnetic?: boolean;
  onClick?: () => void;
  href?: string;
  download?: boolean | string;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant,
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  magnetic = false,
  onClick,
  href,
  download,
  className = '',
  children,
}: ButtonProps) {
  const ref = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!magnetic || e.pointerType !== 'mouse' || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (left + width / 2)) * 0.18;
    const dy = (e.clientY - (top + height / 2)) * 0.18;

    waapi.animate(ref.current, {
      translate: `${dx.toFixed(1)}px ${dy.toFixed(1)}px`,
      duration: 240,
      ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
    });
  };

  const handlePointerLeave = () => {
    if (!magnetic || !ref.current) return;
    const el = ref.current;
    const anim = waapi.animate(el, {
      translate: '0px 0px',
      duration: 380,
      ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
      persist: false,
    });
    anim.then(() => {
      anim.cancel();
      el.style.translate = '';
    });
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full font-medium cursor-pointer active:scale-[0.97] transition-[background-color,color,border-color,transform] duration-200';

  const variants = {
    primary: 'bg-primary text-background hover:bg-neutral-state',
    secondary: 'bg-surface text-primary hover:bg-surface/80 border border-border',
    outline: 'border border-border text-primary hover:bg-white/5',
    ghost: 'text-secondary hover:text-primary hover:bg-white/5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </>
  );

  if (href) {
    const isExternal = /^https?:\/\//i.test(href);
    return (
      <a
        ref={(node) => {
          ref.current = node;
        }}
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        download={download}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`group ${combinedClassName}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      ref={(node) => {
        ref.current = node;
      }}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group ${combinedClassName}`}
    >
      {content}
    </button>
  );
}
