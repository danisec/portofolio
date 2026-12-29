interface VisualTileProps {
  alt: string;
  children: React.ReactNode;
}

function VisualTile({ alt, children }: VisualTileProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="@container relative h-66 overflow-hidden bg-slate-200 sm:h-68 xl:h-84 dark:bg-neutral-800"
    >
      <div className="absolute inset-0 flex items-center justify-center gap-4 p-4 sm:p-5">
        {children}
      </div>
    </div>
  );
}

export default VisualTile;
