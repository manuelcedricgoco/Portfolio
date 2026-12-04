import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export function Tag({ children, accent = false, className }: { children: ReactNode; accent?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 text-[0.8rem] leading-5 font-medium',
        accent ? 'bg-accent-soft text-accent-text' : 'bg-elevated text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
