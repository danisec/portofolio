interface ThumbnailFrameProps {
  id: string;
  alt: string;
  background: string;
  children: React.ReactNode;
}

// Every thumbnail is drawn on a 640x400 canvas. Text stays at 19 units or more so it reads on phones.
function ThumbnailFrame({ id, alt, background, children }: ThumbnailFrameProps) {
  return (
    <div className="relative aspect-[16/10] self-stretch overflow-hidden">
      <svg
        role="img"
        aria-label={alt}
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full select-none"
      >
        <defs>
          <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow
              dx="0"
              dy="14"
              stdDeviation="14"
              floodColor="#0b1220"
              floodOpacity="0.22"
            />
          </filter>
        </defs>
        <rect x="-320" y="-200" width="1280" height="800" fill={background} />
        {children}
      </svg>
    </div>
  );
}

// Lifts one layer when the card is hovered or focused, as a cue that the card opens.
export function LiftOnHover({ children }: { children: React.ReactNode }) {
  return (
    <g className="transition-[translate] duration-500 ease-out motion-safe:group-focus-within:-translate-y-2 motion-safe:group-hover:-translate-y-2">
      {children}
    </g>
  );
}

export function CheckMark({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <path
      d={`M${x - 9} ${y + 1}l6 6 12-13`}
      fill="none"
      stroke={color}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

export default ThumbnailFrame;
