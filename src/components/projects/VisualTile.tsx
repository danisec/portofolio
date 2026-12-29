import clsx from 'clsx';

interface VisualTileProps {
  alt: string;
  background?: string;
  isThumbnail?: boolean;
  children: React.ReactNode;
}

function VisualTile({
  alt,
  background = 'bg-slate-200 dark:bg-neutral-800',
  isThumbnail,
  children,
}: VisualTileProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={clsx(
        '@container relative overflow-hidden',
        isThumbnail ? 'p-4 sm:p-5 xl:h-full' : 'h-66 sm:h-68 xl:h-84',
        background,
      )}
    >
      {/* Same padding and 16:10 box as the screenshot thumbnails, so every tile has one height. */}
      {isThumbnail && <div className="aspect-[16/10]" />}
      <div className="absolute inset-0 flex items-center justify-center gap-4 p-4 sm:p-5">
        {children}
      </div>
    </div>
  );
}

export default VisualTile;
