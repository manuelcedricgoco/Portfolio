import { m } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GithubIcon, LinkedinIcon } from '@/components/BrandIcons';
import { buttonClasses } from '@/components/Button';
import { SectionLink } from '@/components/SectionLink';
import portrait from '@/assets/images/profile/portrait.webp';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { prefetchProjectDetails } from '@/lib/routes';
import { EASE, fadeUp, staggerContainer } from '@/lib/variants';

const container = staggerContainer(0.08, 0.05);
const itemTransition = { duration: 0.6, ease: EASE };

const linkClass = 'inline-flex items-center gap-2 transition-colors hover:text-fg';

/** Wraps hyphenated words in a no-wrap span so "Real-World" never breaks after the hyphen. */
function NoBreakHyphens({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\w+(?:-\w+)+)/).map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div aria-hidden="true" className="hero-contours" />

      <m.div className="container-page" variants={container} initial="hidden" animate="visible">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <m.p variants={fadeUp} transition={itemTransition} className="text-base text-muted sm:text-lg">
              {profile.role} in Occidental Mindoro, Philippines
            </m.p>

            <m.h1
              id="hero-title"
              variants={fadeUp}
              transition={itemTransition}
              className="mt-5 text-[2.35rem] leading-[1.02] sm:text-[3.4rem] lg:text-[4.1rem] xl:text-[4.6rem]"
            >
              <NoBreakHyphens text={profile.headline} />
            </m.h1>

            <m.p variants={fadeUp} transition={itemTransition} className="mt-6 max-w-[58ch] text-base text-muted sm:text-lg">
              {profile.intro}
            </m.p>

            <m.div variants={fadeUp} transition={itemTransition} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <SectionLink section="projects" className={buttonClasses('primary', 'lg')}>
                See my work
                <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </SectionLink>
              <SectionLink section="contact" className={buttonClasses('secondary', 'lg')}>
                Contact me
              </SectionLink>
              <ul className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted sm:mt-0 sm:ml-4">
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <GithubIcon className="size-4" />
                    GitHub
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
                {profile.linkedin && (
                  <li>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      <LinkedinIcon className="size-4" />
                      LinkedIn
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                )}
                {profile.email && (
                  <li>
                    <a href={`mailto:${profile.email}`} className={linkClass}>
                      <Mail className="size-4" aria-hidden="true" />
                      Email
                    </a>
                  </li>
                )}
              </ul>
            </m.div>
          </div>

          <m.div variants={fadeUp} transition={{ ...itemTransition, duration: 0.8 }} className="min-w-0 lg:col-span-4">
            <figure className="relative mx-auto w-full max-w-[15rem] sm:max-w-[19rem] lg:max-w-none">
              <img
                src={portrait}
                alt={`Portrait of ${profile.name}`}
                width={800}
                height={1067}
                className="aspect-[4/5] w-full rounded-[1.25rem] border border-line-strong object-cover object-top shadow-[var(--shadow-panel)]"
                fetchPriority="high"
              />
              <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/90 px-3 py-1.5 text-sm backdrop-blur">
                <span aria-hidden="true" className="size-2 rounded-full bg-sun" />
                {profile.education.level}, {profile.education.campus}
              </figcaption>
            </figure>
          </m.div>
        </div>

        {/* Quick index of every system, so visitors can jump straight to a case study. */}
        <m.nav variants={fadeUp} transition={itemTransition} aria-label="Systems I’ve built" className="mt-16 border-t border-line-strong lg:mt-20">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {projects.map((project) => (
              <li key={project.slug} className="border-b border-line lg:border-b-0 [&:not(:last-child)]:lg:border-r">
                <Link
                  to={`/projects/${project.slug}`}
                  onPointerEnter={prefetchProjectDetails}
                  onFocus={prefetchProjectDetails}
                  className="group relative flex h-full flex-col gap-1 px-1 py-5 transition-colors hover:bg-accent-soft sm:px-4 lg:py-7"
                >
                  <span aria-hidden="true" className="absolute inset-x-0 -top-px h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                  <span className="flex items-center gap-2 text-xl font-bold tracking-tight [font-stretch:118%]">
                    {project.shortTitle}
                    <ArrowRight className="size-4 -translate-x-1 text-accent-text opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-muted">
                    {project.type}
                    {project.team && ` (${project.team.label.toLowerCase()})`}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </m.nav>
      </m.div>
    </section>
  );
}
