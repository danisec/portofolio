'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import CheckIcon from '@/components/atoms/svg/Check';
import CopyIcon from '@/components/atoms/svg/Copy';
import { siteConfig } from '@/lib/site';

type Status = 'idle' | 'copied' | 'failed';

const messages: Record<Status, string> = {
  idle: '',
  copied: 'Copied',
  failed: 'Select the address to copy it',
};

function CopyEmailButton() {
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = window.setTimeout(() => setStatus('idle'), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <span className="relative inline-flex shrink-0">
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        title="Copy email address"
        className={clsx(
          'inline-flex size-11 items-center justify-center rounded-xl transition-colors hover:bg-slate-200 focus-visible:-outline-offset-2 active:bg-slate-300 dark:hover:bg-neutral-800 dark:active:bg-neutral-700',
          status === 'copied'
            ? 'text-emerald-700 dark:text-emerald-400'
            : 'text-muted hover:text-slate-900 dark:hover:text-white',
        )}
      >
        <span aria-hidden="true">
          {status === 'copied' ? (
            <CheckIcon $className="size-5" />
          ) : (
            <CopyIcon $className="size-5" />
          )}
        </span>
      </button>
      <span
        role="status"
        className={clsx(
          status === 'idle'
            ? 'sr-only'
            : 'pointer-events-none absolute right-0 bottom-full mb-1 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white sm:top-1/2 sm:right-auto sm:bottom-auto sm:left-full sm:mb-0 sm:ml-2 sm:-translate-y-1/2 dark:bg-neutral-100 dark:text-neutral-900',
        )}
      >
        {messages[status]}
      </span>
    </span>
  );
}

export default CopyEmailButton;
