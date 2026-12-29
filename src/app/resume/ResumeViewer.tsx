'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import ButtonLink from '@/components/atoms/ButtonLink';
import { siteConfig } from '@/lib/site';

type Status = 'loading' | 'ready' | 'unsupported';

function ResumeViewer() {
  const [status, setStatus] = useState<Status>('loading');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Undefined in browsers that predate the property, so only an explicit false means no viewer.
    if (navigator.pdfViewerEnabled === false) setStatus('unsupported');
    setMounted(true);
  }, []);

  return (
    <div
      className={clsx(
        'relative overflow-hidden rounded-2xl bg-slate-200 dark:bg-neutral-800',
        status === 'unsupported' ? 'h-70' : 'h-[70dvh] min-h-110 lg:h-[82dvh]',
      )}
    >
      {status !== 'ready' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          {status === 'loading' ? (
            <>
              <p className="font-semibold">Loading the resume</p>
              <p className="text-body text-sm">Download PDF already works while the page loads.</p>
            </>
          ) : (
            <>
              <p className="font-semibold text-balance">This browser cannot show the PDF here</p>
              <p className="text-body text-sm">Download the file or open it in a new tab.</p>
              <ButtonLink href={siteConfig.resumePdf} download>
                Download PDF
              </ButtonLink>
            </>
          )}
        </div>
      )}
      {mounted && status !== 'unsupported' && (
        <iframe
          src={siteConfig.resumePdf}
          title="Resume of Dani Aprilyanto (PDF)"
          onLoad={() => setStatus('ready')}
          className="relative h-full w-full"
        />
      )}
    </div>
  );
}

export default ResumeViewer;
