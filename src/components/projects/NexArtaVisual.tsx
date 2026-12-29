import clsx from 'clsx';
import Image from 'next/image';
import ArrowRight from '@/components/atoms/svg/ArrowRight';

const receiptLines = [
  { item: 'Soto ayam', price: '25.000' },
  { item: 'Nasi putih x2', price: '12.000' },
  { item: 'Es teh x2', price: '16.000' },
  { item: 'Kopi susu', price: '18.000' },
];

function Receipt({ className }: { className?: string }) {
  return (
    <div className={clsx('rounded-sm bg-white p-4 text-sm text-slate-900', className)}>
      <p className="text-center text-base font-semibold">Warung Rasa</p>
      <p className="text-center text-slate-600">28 Dec 2026, 12.41</p>
      <div className="my-2 space-y-1 border-y border-slate-300 py-2">
        {receiptLines.map(({ item, price }) => (
          <p key={item} className="flex justify-between gap-2 whitespace-nowrap">
            <span>{item}</span>
            <span>{price}</span>
          </p>
        ))}
      </div>
      <p className="flex justify-between text-base font-semibold">
        <span>Total</span>
        <span>71.000</span>
      </p>
    </div>
  );
}

function Arrow({ className }: { className?: string }) {
  return (
    <span className={clsx('text-teal-700', className)}>
      <ArrowRight $className="size-6" />
    </span>
  );
}

export function NexArtaFlow() {
  return (
    <div
      role="img"
      aria-label="NexArta: a receipt for 71.000 rupiah, the review step with merchant, total, date and suggested category filled in, and the saved transaction under Food and Dining"
      className="flex items-start justify-center gap-6 rounded-2xl bg-[#ddf3ef] p-5 text-slate-900 md:p-9 xl:justify-between"
    >
      <div className="hidden space-y-3 md:block">
        <p className="font-semibold">Receipt</p>
        <Receipt className="w-59" />
      </div>
      <Arrow className="mt-44 hidden shrink-0 md:block" />
      <div className="w-full max-w-80 min-w-0 space-y-3">
        <p className="font-semibold">Check what the app read</p>
        <Image
          src="/images/projects/nexarta-review.webp"
          alt=""
          width={1074}
          height={1731}
          sizes="320px"
          priority
          className="h-auto w-full rounded-2xl"
        />
      </div>
      <Arrow className="mt-44 hidden shrink-0 xl:block" />
      <div className="hidden w-full max-w-80 min-w-0 space-y-3 xl:block">
        <p className="font-semibold">Saved transaction</p>
        <Image
          src="/images/projects/nexarta-saved.webp"
          alt=""
          width={1074}
          height={560}
          sizes="320px"
          className="h-auto w-full rounded-2xl"
        />
      </div>
    </div>
  );
}
