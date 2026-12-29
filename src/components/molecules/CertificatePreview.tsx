'use client';

import { useId, useRef, useState } from 'react';
import Image from 'next/image';
import clsx from 'clsx';
import CloseIcon from '@/components/atoms/svg/Close';
import type { Certificate } from '@/data/educations';

interface CertificatePreviewProps {
  certificate: Certificate;
  className?: string;
}

function CertificatePreview({ certificate, className }: CertificatePreviewProps) {
  const { name, issuer, issued, image, source } = certificate;
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const [imageStatus, setImageStatus] = useState<'loading' | 'ready' | 'failed'>('loading');

  const open = () => {
    setOpened(true);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  const closeOnBackdrop = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className={clsx('text-link shrink-0 text-sm', className)}
      >
        View certificate
        <span className="sr-only">: {name}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={closeOnBackdrop}
        className="m-auto max-h-[94dvh] w-[min(calc(100vw-1.5rem),60rem)] max-w-none flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[var(--background)] p-0 text-[var(--foreground)] backdrop:bg-black/70 open:flex dark:border-neutral-700"
      >
        <div className="flex items-start justify-between gap-4 py-3 pr-3 pl-4 sm:pl-6">
          <div className="pt-1">
            <h2 id={titleId} className="text-lg/snug font-semibold">
              {name}
            </h2>
            <p className="text-muted mt-0.5 text-sm">
              {issuer}, {issued}
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close preview"
            className="text-muted inline-flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:-outline-offset-2 active:bg-slate-300 dark:hover:bg-neutral-800 dark:hover:text-white dark:active:bg-neutral-700"
          >
            <span aria-hidden="true">
              <CloseIcon $className="size-6" />
            </span>
          </button>
        </div>

        <div className="relative flex min-h-0 justify-center bg-slate-200 dark:bg-neutral-800">
          {opened && imageStatus !== 'failed' && (
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 64rem) 958px, calc(100vw - 26px)"
              loading="eager"
              onLoad={() => setImageStatus('ready')}
              onError={() => setImageStatus('failed')}
              className="h-auto max-h-[calc(94dvh-9rem)] w-full object-contain"
            />
          )}
          {imageStatus !== 'ready' && (
            <p
              role="status"
              className={clsx(
                'text-body flex items-center justify-center p-6 text-center text-sm',
                imageStatus === 'loading' ? 'absolute inset-0' : 'min-h-60',
              )}
            >
              {imageStatus === 'loading'
                ? 'Loading certificate'
                : 'The image did not load. Open the original below.'}
            </p>
          )}
        </div>

        <div className="px-4 py-1.5 sm:px-6">
          <a href={source.url} target="_blank" rel="noreferrer" className="text-link text-sm">
            {source.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </dialog>
    </>
  );
}

export default CertificatePreview;
