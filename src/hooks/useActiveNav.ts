'use client';

import { usePathname } from 'next/navigation';
import { sectionIds } from '@/data/navigation';
import useScrollSpy from '@/hooks/useScrollSpy';

function useActiveNav() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const section = useScrollSpy({ sectionIds, enabled: isHome });

  if (isHome) return section || 'overview';
  if (pathname.startsWith('/projects')) return 'projects';
  if (pathname.startsWith('/resume')) return 'resume';
  return '';
}

export default useActiveNav;
