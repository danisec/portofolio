import { getImageProps } from 'next/image';
import type { Shot } from '@/data/projects';

const fullWidth = '(min-width: 80rem) 1152px, calc(100vw - 64px)';
const desktopMedia = '(min-width: 48rem)';

interface ProjectScreenProps {
  desktop: Shot;
  mobile?: Shot;
  preloadOnDesktop?: boolean;
  className?: string;
}

function ProjectScreen({ desktop, mobile, preloadOnDesktop, className }: ProjectScreenProps) {
  const { props: desktopProps } = getImageProps({ ...desktop, sizes: fullWidth });
  const { props: mobileProps } = getImageProps({
    ...(mobile ?? desktop),
    sizes: mobile ? 'calc(100vw - 32px)' : fullWidth,
  });

  return (
    <div className={className}>
      {preloadOnDesktop && (
        <link
          rel="preload"
          as="image"
          media={desktopMedia}
          imageSrcSet={desktopProps.srcSet}
          imageSizes={desktopProps.sizes}
          fetchPriority="high"
        />
      )}
      <picture>
        <source
          media={desktopMedia}
          srcSet={desktopProps.srcSet}
          sizes={desktopProps.sizes}
          width={desktop.width}
          height={desktop.height}
        />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img
          {...mobileProps}
          className="h-auto w-full rounded-xl border border-slate-200 md:rounded-2xl dark:border-neutral-700"
        />
      </picture>
    </div>
  );
}

export default ProjectScreen;
