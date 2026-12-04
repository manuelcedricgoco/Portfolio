import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { profile } from '@/data/profile';

/** Rendered beside the journey timeline (see Journey.tsx). Edit the details in src/data/profile.ts. */
export function Education() {
  const { degree, level, campus, status } = profile.education;
  const details = [
    { label: 'Degree', value: degree },
    { label: 'Level', value: level },
    { label: 'Campus', value: campus },
    { label: 'Status', value: status },
  ];

  return (
    <section id="education" aria-labelledby="education-title" className="lg:sticky lg:top-28">
      <SectionHeading id="education-title" title="Education" size="compact" />
      <Reveal>
        <dl className="border-t border-line-strong">
          {details.map(({ label, value }) => (
            <div key={label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
