import { Award, Medal } from 'lucide-react';
import { useState } from 'react';
import { ImageLightbox } from '@/components/ImageLightbox';
import { RevealGroup, RevealListItem } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { SmartImage } from '@/components/SmartImage';
import { awards, certificates } from '@/data/achievements';
import type { Achievement } from '@/data/types';
import { cn } from '@/utils/cn';
import type { ProjectImage } from '@/utils/projectImages';

const all: Achievement[] = [...awards, ...certificates];
const lightboxImages: ProjectImage[] = all.map((item) => ({
  src: item.image,
  caption: `${item.title} · ${item.badge}`,
  file: item.id,
}));

function AchievementCard({ item, onOpen }: { item: Achievement; onOpen: () => void }) {
  const Icon = item.kind === 'award' ? Medal : Award;
  return (
    <RevealListItem>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_28px_60px_-34px_var(--accent)]">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`View ${item.title} (${item.badge}) full size`}
          className="relative block aspect-[4/3] w-full overflow-hidden bg-elevated"
        >
          <SmartImage
            src={item.image}
            alt=""
            className="size-full"
            imgClassName="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface/90 px-2.5 py-1 text-xs font-medium text-fg backdrop-blur">
            <Icon className="size-3.5 text-accent-text" aria-hidden="true" />
            {item.badge}
          </span>
        </button>
        <div className="flex flex-1 flex-col p-5">
          <h4 className="text-base leading-snug font-semibold">{item.title}</h4>
          <p className="mt-1.5 text-sm text-muted">{item.issuer}</p>
          <p className="mt-3 text-sm text-muted">{item.detail}</p>
          <p className="mt-auto pt-4 font-mono text-xs text-accent-text">{item.date}</p>
        </div>
      </article>
    </RevealListItem>
  );
}

export function Achievements() {
  const [index, setIndex] = useState<number | null>(null);

  const renderGroup = (title: string, items: Achievement[], columns: string) => (
    <div>
      <h3 className="mb-6 text-xl font-semibold">{title}</h3>
      <RevealGroup>
        <ul className={cn('grid gap-6', columns)}>
          {items.map((item) => (
            <AchievementCard key={item.id} item={item} onOpen={() => setIndex(all.indexOf(item))} />
          ))}
        </ul>
      </RevealGroup>
    </div>
  );

  return (
    <Section id="achievements" labelledBy="achievements-title">
      <SectionHeading
        id="achievements-title"
        title="Achievements & Certificates"
        description="Academic recognition from my BSIT program and seminars I’ve completed. Select any card to view it full size."
      />
      <div className="space-y-14">
        {renderGroup('Academic Awards', awards, 'sm:grid-cols-2 lg:grid-cols-3')}
        {renderGroup('Certificates', certificates, 'sm:grid-cols-2 lg:grid-cols-4')}
      </div>

      <ImageLightbox
        images={lightboxImages}
        index={index}
        title="Achievement"
        noun="certificate"
        onClose={() => setIndex(null)}
        onChange={setIndex}
      />
    </Section>
  );
}
