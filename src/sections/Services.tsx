import { Globe, Layers, LayoutDashboard, Palette, Smartphone, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { getProject } from '@/data/projects';
import { services } from '@/data/services';
import type { ServiceIconKey } from '@/data/types';

const icons: Record<ServiceIconKey, LucideIcon> = {
  globe: Globe,
  layers: Layers,
  'layout-dashboard': LayoutDashboard,
  palette: Palette,
  smartphone: Smartphone,
};

export function Services() {
  return (
    <Section id="services" labelledBy="services-title" tone="band">
      <SectionHeading
        id="services-title"
        title="What I Can Build"
        description="Areas I focus on, each with the projects that show it. Based on academic and personal projects, not commercial client work."
      />

      <Reveal>
        <ul className="border-t border-line-strong">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <li key={service.title} className="grid gap-3 border-b border-line py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                <h3 className="flex items-center gap-3 text-lg font-semibold md:col-span-4">
                  <Icon className="size-5 shrink-0 self-center text-accent-text" aria-hidden="true" />
                  {service.title}
                </h3>
                <p className="text-muted md:col-span-5">{service.description}</p>
                <p className="text-sm text-muted md:col-span-3 md:text-right">
                  {service.examples ? (
                    <>
                      <span className="sr-only">Seen in </span>
                      {service.examples.map((slug, i) => {
                        const project = getProject(slug);
                        if (!project) return null;
                        return (
                          <span key={slug}>
                            {i > 0 && ', '}
                            <Link to={`/projects/${slug}`} className="font-semibold text-accent-text underline-offset-2 hover:underline">
                              {project.shortTitle}
                            </Link>
                          </span>
                        );
                      })}
                    </>
                  ) : (
                    service.status
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
