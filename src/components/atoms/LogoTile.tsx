import Image from 'next/image';

function LogoTile({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5 dark:border-neutral-700">
      <Image src={src} alt={alt} width={40} height={40} className="size-10 object-contain" />
    </span>
  );
}

export default LogoTile;
