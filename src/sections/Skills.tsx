import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { TechIcon } from '@/components/TechIcon';
import { skillCategories } from '@/data/skills';

export function Skills() {
  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHeading
        id="skills-title"
        title="Skills & Technologies"
        description="What I use to design, build, and ship web and mobile software. Listed as tools I work with, not ratings."
      />

      <Reveal>
        <div className="border-t border-line-strong">
          {skillCategories.map((category) => {
            const headingId = `skills-${category.id}`;
            return (
              <section key={category.id} aria-labelledby={headingId} className="grid gap-5 border-b border-line py-7 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <h3 id={headingId} className="text-lg font-semibold">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{category.description}</p>
                </div>
                <ul className="flex flex-wrap content-start gap-2 md:col-span-8">
                  {category.items.map((name) => (
                    <li
                      key={name}
                      className="group inline-flex items-center gap-2.5 rounded-lg border border-line px-3 py-2 text-sm font-medium transition-colors hover:border-accent/60"
                    >
                      <TechIcon name={name} className="size-[18px] shrink-0 text-muted transition-colors group-hover:text-accent-text" />
                      {name}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
