'use client';

import { useTheme } from 'next-themes';
import { flushSync } from 'react-dom';
import Moon from '@/components/atoms/svg/Moon';
import Sun from '@/components/atoms/svg/Sun';

// The old icon leaves in 150ms and the new one waits 100ms, so the two never read as one shape.
const iconMotion = 'col-start-1 row-start-1 size-5 transition-[opacity,rotate,scale] ease-out';

function ButtonTheme() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || prefersReducedMotion) {
      setTheme(next);
      return;
    }

    // Keyboard clicks report 0,0 as the pointer position, so the circle starts from the button itself.
    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const viewTransition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });

    viewTransition.ready
      .then(() => {
        const radius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y),
        );
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
          },
          {
            duration: 300,
            easing: 'ease-in-out',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {});
  };

  return (
    <button
      type="button"
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-slate-100 transition-colors [view-transition-name:theme-toggle] hover:bg-slate-200 active:bg-slate-300 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:active:bg-neutral-600"
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      onClick={toggleTheme}
    >
      <span aria-hidden="true" className="grid">
        <Sun
          className={`${iconMotion} delay-100 duration-300 dark:scale-50 dark:rotate-90 dark:opacity-0 dark:delay-0 dark:duration-150`}
        />
        <Moon
          className={`${iconMotion} scale-50 -rotate-90 opacity-0 duration-150 dark:scale-100 dark:rotate-0 dark:opacity-100 dark:delay-100 dark:duration-300`}
        />
      </span>
    </button>
  );
}

export default ButtonTheme;
