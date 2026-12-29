import Link from 'next/link';
import clsx from 'clsx';

const base =
  'inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 text-base font-semibold transition-colors';

const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800',
  secondary:
    'border border-slate-400 bg-slate-100 text-slate-900 hover:bg-slate-200 active:bg-slate-300 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700 dark:active:bg-neutral-600',
};

export function buttonClass(variant: keyof typeof variants = 'primary', className?: string) {
  return clsx(base, variants[variant], className);
}

interface ButtonLinkProps {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  external?: boolean;
  download?: boolean;
  children: React.ReactNode;
}

function ButtonLink({
  href,
  variant = 'primary',
  className,
  external,
  download,
  children,
}: ButtonLinkProps) {
  if (external || download || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        download={download}
        className={buttonClass(variant, className)}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}

export default ButtonLink;
