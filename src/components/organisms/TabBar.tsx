'use client';

import Link from 'next/link';
import clsx from 'clsx';
import navigation from '@/data/navigation';
import useActiveNav from '@/hooks/useActiveNav';

const tabs = navigation.filter((item) => item.inTabBar);

function TabBar() {
  const active = useActiveNav();

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-[var(--background)] pb-[env(safe-area-inset-bottom)] lg:hidden dark:border-zinc-800"
    >
      <ul className="mx-auto flex max-w-xl">
        {tabs.map(({ id, href, label, shortLabel, Icon }) => {
          const isActive = active === id;

          return (
            <li key={id} className="min-w-0 flex-1">
              <Link
                href={href}
                aria-current={isActive ? 'location' : undefined}
                className={clsx(
                  'flex min-h-14 flex-col items-center justify-center gap-1 text-xs transition-colors',
                  isActive
                    ? 'font-semibold text-blue-600 dark:text-blue-400'
                    : 'text-muted font-medium hover:text-slate-900 active:text-blue-600 dark:hover:text-white',
                )}
              >
                <span aria-hidden="true">
                  <Icon $className="size-5" />
                </span>
                {shortLabel ?? label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default TabBar;
