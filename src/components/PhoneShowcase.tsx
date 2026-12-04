import { SmartImage } from '@/components/SmartImage';
import type { ProjectImage } from '@/utils/projectImages';
import { cn } from '@/utils/cn';

type PhoneFrameProps = {
  image: ProjectImage;
  alt: string;
  className?: string;
  eager?: boolean;
  /** "height": fill the parent's height (showcase); "width": fill the parent's width (grids) */
  fit?: 'height' | 'width';
};

/** A phone-shaped frame for one portrait screenshot. */
export function PhoneFrame({ image, alt, className, eager, fit = 'width' }: PhoneFrameProps) {
  return (
    <div
      className={cn(
        'rounded-[1.6rem] border border-line-strong bg-[#0a1316] p-[5px] shadow-[var(--shadow-panel)]',
        fit === 'height' ? 'h-full' : 'w-full',
        className,
      )}
    >
      <SmartImage
        src={image.src}
        alt={alt}
        eager={eager}
        className={cn('aspect-[9/19.5] rounded-[1.25rem]', fit === 'height' ? 'h-full w-auto' : 'w-full')}
      />
    </div>
  );
}

type PhoneShowcaseProps = {
  images: ProjectImage[];
  title: string;
  className?: string;
  eager?: boolean;
};

/** Up to three phone screenshots side by side on a soft backdrop; used for mobile projects. */
export function PhoneShowcase({ images, title, className, eager }: PhoneShowcaseProps) {
  const shown = images.slice(0, 3);
  return (
    <div className={cn('relative isolate flex items-center justify-center gap-4 overflow-hidden bg-elevated px-6 py-5 sm:gap-6', className)}>
      <div aria-hidden="true" className="hero-contours" />
      {shown.map((image, index) => (
        <PhoneFrame
          key={image.src}
          image={image}
          eager={eager}
          fit="height"
          alt={`${title}: ${image.caption}`}
          className={cn(shown.length === 3 && index !== 1 && 'hidden h-[88%] sm:block')}
        />
      ))}
    </div>
  );
}
