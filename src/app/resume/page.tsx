import type { Metadata } from 'next';
import ButtonLink from '@/components/atoms/ButtonLink';
import { JsonLd } from '@/components/atoms/JsonLd';
import DocumentIcon from '@/components/atoms/svg/Document';
import SiteShell from '@/components/organisms/SiteShell';
import { siteConfig } from '@/lib/site';
import { breadcrumbSchema } from '@/lib/structured-data';
import ResumeViewer from './ResumeViewer';

const title = `Resume | ${siteConfig.name}`;
const description =
  'Resume of Dani Aprilyanto, full-stack web developer: work experience, projects, education and technical skills. Read it here or download the PDF.';
const images = [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.title }];

export const metadata: Metadata = {
  title: 'Resume',
  description,
  alternates: {
    canonical: '/resume',
  },
  openGraph: {
    type: 'profile',
    url: '/resume',
    siteName: siteConfig.name,
    title,
    description,
    images,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images,
  },
};

export default function ResumePage() {
  return (
    <SiteShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Resume', url: '/resume' },
        ])}
      />
      <div className="section-shell space-y-8 pt-6 pb-10 xl:pt-12 xl:pb-14">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true">
                <DocumentIcon $className="size-9" />
              </span>
              <h1 className="section-title">Resume</h1>
            </div>
            <p className="text-body mt-3">PDF, updated {siteConfig.resumeUpdated}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={siteConfig.resumePdf} download>
              Download PDF
            </ButtonLink>
            <ButtonLink href={siteConfig.resumePdf} variant="secondary" external>
              Open in new tab
            </ButtonLink>
          </div>
        </div>
        <ResumeViewer />
      </div>
    </SiteShell>
  );
}
