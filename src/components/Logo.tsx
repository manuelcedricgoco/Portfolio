import { SectionLink } from '@/components/SectionLink';
import { profile } from '@/data/profile';
import { cn } from '@/utils/cn';

export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <SectionLink
      section="home"
      onNavigate={onNavigate}
      aria-label={`${profile.initials} — back to top`}
      className={cn('group inline-flex items-baseline rounded-md text-[1.35rem] font-bold tracking-tight text-fg [font-stretch:120%]', className)}
    >
      {profile.initials}
      <span className="text-accent-text transition-transform duration-200 group-hover:-translate-y-0.5">.</span>
    </SectionLink>
  );
}
