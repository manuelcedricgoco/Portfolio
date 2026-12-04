import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { TechIcon } from '@/components/TechIcon';
import { profile } from '@/data/profile';

const facts = [
  { label: 'Studying', value: profile.education.degree },
  { label: 'Year and campus', value: `${profile.education.level}, ${profile.education.campus}` },
  { label: 'Focus', value: 'Web, mobile, and information systems' },
  { label: 'Based in', value: profile.location },
];

export function About() {
  return (
    <Section id="about" labelledBy="about-title" tone="band">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-7">
          <SectionHeading id="about-title" title={profile.about.title} size="compact" />

          <Reveal className="space-y-5 text-base text-muted sm:text-lg">
            {profile.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[62ch]">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 max-w-[30ch] text-xl leading-snug font-semibold [font-stretch:110%] sm:text-2xl">{profile.closing}</p>
          </Reveal>
        </div>

        <div className="min-w-0 space-y-10 lg:col-span-5 lg:pt-2">
          <Reveal>
            <dl className="border-t border-line-strong">
              {facts.map(({ label, value }) => (
                <div key={label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <h3 className="text-base font-semibold">Currently learning</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.currentlyLearning.map((tech) => (
                <li key={tech} className="inline-flex items-center gap-2 rounded-full bg-elevated py-1.5 pr-3 pl-2.5 text-sm">
                  <TechIcon name={tech} className="size-4 text-accent-text" />
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
