import type { Metadata } from 'next';
import Link from 'next/link';
import ButtonLink from '@/components/atoms/ButtonLink';
import SiteShell from '@/components/organisms/SiteShell';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <SiteShell>
      <div className="section-shell py-16 xl:py-28">
        <h1 className="text-3xl font-semibold text-balance">This page does not exist</h1>
        <p className="text-body mt-3 max-w-xl">
          The address may be mistyped, or the page has moved.
        </p>
        <div className="mt-6 flex flex-col items-start gap-x-6 gap-y-3 sm:flex-row sm:items-center">
          <ButtonLink href="/#projects">See projects</ButtonLink>
          <Link href="/" className="text-link">
            Go to the home page
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
