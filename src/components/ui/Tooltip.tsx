import { ReactNode, useState } from 'react';

interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

export function Tooltip({ content, children, position = 'top', className = '' }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <div
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      <div
        role="tooltip"
        className={`absolute z-50 px-3 py-1.5 text-xs font-medium text-background bg-primary rounded-md whitespace-nowrap pointer-events-none transition-[opacity,transform] duration-150 ${
          positionClasses[position]
        } ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      >
        {content}
      </div>
    </div>
  );
}
