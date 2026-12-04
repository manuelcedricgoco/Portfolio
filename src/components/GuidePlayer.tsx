import { CirclePlay } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ProjectGuide } from '@/utils/projectGuides';
import { cn } from '@/utils/cn';

type GuidePlayerProps = {
  guides: ProjectGuide[];
  projectTitle: string;
};

/**
 * How-to videos for a case study: one player with controls and a numbered list of walkthroughs.
 * Videos load only when played (preload="none"), so the page stays light.
 */
export function GuidePlayer({ guides, projectTitle }: GuidePlayerProps) {
  const [active, setActive] = useState(0);
  const [userPicked, setUserPicked] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const current = guides[active];

  // Start the chosen walkthrough right away, but never autoplay on first render.
  useEffect(() => {
    if (!userPicked) return;
    void ref.current?.play().catch(() => undefined);
  }, [active, userPicked]);

  if (!current) return null;

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_16rem]">
      <figure className="min-w-0 overflow-hidden rounded-xl border border-line-strong bg-black">
        <video
          key={current.src}
          ref={ref}
          src={current.src}
          poster={current.poster}
          controls
          playsInline
          preload="none"
          aria-label={`${projectTitle} how-to video: ${current.title}`}
          className="aspect-video w-full bg-black object-contain"
        />
        <figcaption className="flex items-center gap-2 border-t border-line bg-surface px-4 py-2.5 text-sm">
          <span className="text-xs font-medium text-faint tabular-nums">
            {String(active + 1).padStart(2, '0')}/{String(guides.length).padStart(2, '0')}
          </span>
          <span className="font-medium">{current.title}</span>
        </figcaption>
      </figure>

      <ol className="flex gap-2 overflow-x-auto pb-1 xl:flex-col xl:overflow-visible xl:pb-0" aria-label="How-to videos">
        {guides.map((guide, index) => {
          const selected = index === active;
          return (
            <li key={guide.src} className="shrink-0 basis-56 xl:basis-auto">
              <button
                type="button"
                aria-current={selected ? 'true' : undefined}
                onClick={() => {
                  setUserPicked(true);
                  setActive(index);
                }}
                className={cn(
                  'flex h-full w-full items-start gap-3 rounded-xl border p-3 text-left text-sm transition-colors',
                  selected ? 'border-accent/60 bg-accent-soft text-fg' : 'border-line text-muted hover:border-line-strong hover:text-fg',
                )}
              >
                <span
                  className={cn(
                    'grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums',
                    selected ? 'bg-accent text-accent-fg' : 'bg-elevated',
                  )}
                >
                  {selected ? <CirclePlay className="size-4" aria-hidden="true" /> : index + 1}
                </span>
                <span className="pt-1 leading-snug">{guide.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
