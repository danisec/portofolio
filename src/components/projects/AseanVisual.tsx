import Image from 'next/image';

const events = { src: '/images/projects/asean-events.webp', width: 780, height: 1230 };
const seat = { src: '/images/projects/asean-seat-ticket.webp', width: 780, height: 985 };
const points = { src: '/images/projects/asean-points.webp', width: 780, height: 790 };

export function AseanScreens() {
  const sizes = '(min-width: 80rem) 304px, (min-width: 48rem) 30vw, 304px';

  return (
    <div
      role="img"
      aria-label="Three member app screens: climate events, a booked event seat, and the points balance"
      className="flex items-start justify-center gap-6 rounded-2xl bg-[#f5f5f0] p-5 md:p-7 xl:gap-12"
    >
      <Image
        {...events}
        alt=""
        sizes={sizes}
        className="hidden h-auto max-w-76 min-w-0 flex-1 md:block"
      />
      <Image
        {...seat}
        alt=""
        sizes={sizes}
        className="hidden h-auto max-w-76 min-w-0 flex-1 md:block"
      />
      <Image {...points} alt="" sizes={sizes} priority className="h-auto max-w-76 min-w-0 flex-1" />
    </div>
  );
}
