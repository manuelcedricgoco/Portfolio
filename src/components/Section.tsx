import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type SectionProps = {
  id: string;
  /** id of the heading inside the section, used as its accessible name */
  labelledBy: string;
  children: ReactNode;
  className?: string;
  /** "band" sets the section on the surface colour to separate it from its neighbours */
  tone?: 'plain' | 'band';
};

export function Section({ id, labelledBy, children, className, tone = 'plain' }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        'relative [scroll-margin-top:-3rem] py-20 sm:py-24 lg:py-28',
        tone === 'band' && 'border-y border-line bg-surface',
        className,
      )}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}
