import { m } from "framer-motion";
import { ArrowRight, Check, Users, Video } from "lucide-react";
import { Link } from "react-router-dom";
import { ButtonLink, buttonClasses } from "@/components/Button";
import { PhoneShowcase } from "@/components/PhoneShowcase";
import { ProjectVideo } from "@/components/ProjectVideo";
import { ProjectVisual } from "@/components/ProjectVisual";
import { SmartImage } from "@/components/SmartImage";
import { Tag } from "@/components/Tag";
import type { Project } from "@/data/types";
import { prefetchProjectDetails } from "@/lib/routes";
import { EASE } from "@/lib/variants";
import { cn } from "@/utils/cn";
import { getProjectGuides } from "@/utils/projectGuides";
import { getProjectImages } from "@/utils/projectImages";
import { getProjectVideo } from "@/utils/projectVideos";

const MAX_TAGS = 6;

type ProjectCardProps = {
  project: Project;
  /** Wide layout spanning both columns on large screens */
  featured?: boolean;
  /** Position in the list, used to stagger the entrance */
  index?: number;
};

export function ProjectCard({
  project,
  featured = false,
  index = 0,
}: ProjectCardProps) {
  const images = getProjectImages(project);
  const cover = images[0];
  const mobile = project.visual === "mobile";
  const video = getProjectVideo(project);
  const guideCount = getProjectGuides(project).length;
  const to = `/projects/${project.slug}`;
  const tags = project.technologies.slice(0, MAX_TAGS);
  const extra = project.technologies.length - tags.length;
  const titleId = `project-${project.slug}-title`;
  const featuredVideo = featured && Boolean(video);

  const media = (
    <Link
      to={to}
      tabIndex={-1}
      aria-hidden="true"
      className={cn(
        "relative block shrink-0 overflow-hidden bg-elevated",
        // Demo videos are 2:1, so their frame matches that ratio and nothing gets cropped.
        video ? "aspect-[2/1]" : "aspect-[16/10]",
        featuredVideo && "lg:rounded-xl",
        featured && !video && "lg:aspect-auto lg:w-[56%]",
      )}
    >
      <div
        className={cn(
          "absolute inset-0",
          !video &&
            !mobile &&
            "transition-transform duration-700 ease-out group-hover:scale-[1.03]",
        )}
      >
        {video ? (
          <ProjectVideo video={video} label={`${project.title} demo`} />
        ) : mobile && cover ? (
          <PhoneShowcase
            images={images}
            title={project.title}
            className="size-full"
          />
        ) : cover ? (
          <SmartImage src={cover.src} alt="" className="size-full" />
        ) : (
          <ProjectVisual
            kind={project.visual}
            title={project.title}
            slug={project.slug}
            confidential={Boolean(project.confidential)}
            className="size-full"
          />
        )}
      </div>
      <span className="absolute top-3 right-3 flex flex-wrap justify-end gap-1.5">
        {project.team && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#f0b542] px-2.5 py-1 text-xs font-semibold text-[#1d1500]">
            <Users className="size-3.5" aria-hidden="true" />
            {project.team.label}
          </span>
        )}
        <span className="rounded-full border border-line-strong bg-surface/90 px-2.5 py-1 text-xs font-medium text-fg backdrop-blur">
          {project.type}
        </span>
      </span>
    </Link>
  );

  return (
    <m.li
      layout="position"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.08 }}
      className={cn(featured && "lg:col-span-2")}
    >
      <article
        aria-labelledby={titleId}
        className={cn(
          "group relative flex h-full overflow-hidden rounded-[1.25rem] border border-line bg-surface transition-colors duration-300 hover:border-accent/60",
          featured ? "flex-col lg:flex-row" : "flex-col",
        )}
      >
        {featuredVideo ? (
          // Featured card: the demo clip with a strip of screenshots under it, so the media column matches the text.
          <div className="flex shrink-0 flex-col gap-3 lg:w-[60%] lg:p-3">
            {media}
            {images.length > 1 && (
              <ul className="hidden grid-cols-3 gap-3 lg:grid">
                {images.slice(1, 4).map((image) => (
                  <li key={image.src}>
                    <Link
                      to={to}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="block overflow-hidden rounded-lg border border-line"
                    >
                      <SmartImage
                        src={image.src}
                        alt=""
                        className="aspect-[16/10] w-full"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          media
        )}

        <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
          <p className="text-sm font-semibold text-accent-text">
            {project.shortTitle}
          </p>
          <h3
            id={titleId}
            className="mt-1 text-xl leading-tight font-bold [font-stretch:112%] sm:text-[1.45rem]"
          >
            <Link
              to={to}
              onPointerEnter={prefetchProjectDetails}
              onFocus={prefetchProjectDetails}
              className="rounded-sm transition-colors hover:text-accent-text"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-3 text-[0.95rem] text-muted">{project.summary}</p>
          {project.team && (
            <p className="mt-3 border-l-2 border-sun pl-3 text-sm text-muted">
              {project.team.note}
            </p>
          )}

          <ul className="mt-4 space-y-2 text-sm text-muted">
            {project.highlights.map((point) => (
              <li key={point} className="flex gap-2">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-accent-text"
                  aria-hidden="true"
                />
                {point}
              </li>
            ))}
          </ul>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {tags.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
            {extra > 0 && (
              <li>
                <Tag accent>+{extra} more</Tag>
              </li>
            )}
          </ul>

          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <Link
              to={to}
              onPointerEnter={prefetchProjectDetails}
              onFocus={prefetchProjectDetails}
              aria-label={`View case study: ${project.title}`}
              className={buttonClasses("primary", "md")}
            >
              View Case Study
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            {project.github && (
              <ButtonLink
                href={project.github}
                external
                variant="secondary"
                aria-label={`${project.title} on GitHub (opens in a new tab)`}
              >
                GitHub
              </ButtonLink>
            )}
            {guideCount > 0 && (
              <Link
                to={`${to}#${project.slug}-guides`}
                onPointerEnter={prefetchProjectDetails}
                onFocus={prefetchProjectDetails}
                className="inline-flex items-center gap-1.5 self-center rounded-sm text-sm text-muted underline-offset-2 transition-colors hover:text-accent-text hover:underline"
              >
                <Video className="size-4" aria-hidden="true" />
                {guideCount} how-to {guideCount === 1 ? "video" : "videos"}
              </Link>
            )}
          </div>
        </div>
      </article>
    </m.li>
  );
}
