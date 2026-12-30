'use client';

import Link from 'next/link';
import clsx from 'clsx';
import SocialLinks from '@/components/molecules/SocialLinks';
import navigation from '@/data/navigation';
import useActiveNav from '@/hooks/useActiveNav';

function Sidebar() {
  const active = useActiveNav();

  return (
    <div className="flex min-h-full flex-col justify-center gap-4 px-4 py-6">
      <nav aria-labelledby="sidebar-navigation" className="space-y-4">
        <p id="sidebar-navigation" className="text-muted text-sm font-semibold">
          Navigation
        </p>
        <ul className="flex flex-col gap-1">
          {navigation.map(({ id, href, label, Icon }) => {
            const isActive = active === id;

            return (
              <li key={id}>
                <Link
                  href={href}
                  aria-current={isActive ? (id === 'resume' ? 'page' : 'location') : undefined}
                  className={clsx(
                    'flex min-h-11 items-center gap-3 rounded-xl border px-3 text-sm transition-colors',
                    isActive
                      ? 'border-blue-200 bg-blue-50 font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300'
                      : 'text-muted border-transparent font-medium hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200 dark:hover:bg-neutral-900 dark:hover:text-white dark:active:bg-neutral-800',
                  )}
                >
                  <span aria-hidden="true">
                    <Icon $className="size-5" />
                  </span>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <section aria-labelledby="sidebar-connect" className="space-y-4">
        <p id="sidebar-connect" className="text-muted text-sm font-semibold">
          Connect
        </p>
        <SocialLinks />
      </section>
    </div>
  );
}

export default Sidebar;
