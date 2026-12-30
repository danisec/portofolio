import Image, { getImageProps } from 'next/image';
import type { Shot } from '@/data/projects';

// Phones get a file larger than the slot so the small interface text stays sharp when pinch-zoomed.
const sizes =
  '(min-width: 103rem) 1360px, (min-width: 80rem) calc(100vw - 288px), (min-width: 48rem) calc(100vw - 64px), 640px';

interface ProjectScreenProps {
  shot: Shot;
  preloadOnDesktop?: boolean;
  className?: string;
}

function ProjectScreen({ shot, preloadOnDesktop, className }: ProjectScreenProps) {
  const { props } = getImageProps({ ...shot, sizes });

  return (
    <div className={className}>
      {preloadOnDesktop && (
        <link
          rel="preload"
          as="image"
          media="(min-width: 48rem)"
          imageSrcSet={props.srcSet}
          imageSizes={props.sizes}
          fetchPriority="high"
        />
      )}
      <Image
        {...shot}
        alt={shot.alt}
        sizes={sizes}
        className="h-auto w-full rounded-xl border border-slate-200 md:rounded-2xl dark:border-neutral-700"
      />
    </div>
  );
}

export default ProjectScreen;
