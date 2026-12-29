'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import ButtonTheme from '@/components/molecules/ButtonTheme';
import { siteConfig } from '@/lib/site';

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={clsx(
        'sticky top-0 z-30 border-b transition-colors duration-300',
        scrolled
          ? 'border-zinc-200 bg-[color:var(--background)]/90 backdrop-blur dark:border-zinc-800'
          : 'border-transparent',
      )}
    >
      <div className="section-shell flex h-[calc(var(--header-height)-1px)] items-center justify-between gap-4">
        <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inset-0 rounded-full bg-emerald-400 motion-safe:animate-ping" />
            <span className="relative size-2 rounded-full bg-emerald-500" />
          </span>
          {siteConfig.availability}
        </p>
        <ButtonTheme />
      </div>
    </header>
  );
}

export default Header;
