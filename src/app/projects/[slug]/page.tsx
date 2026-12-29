import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ButtonLink from '@/components/atoms/ButtonLink';
import { ChipList } from '@/components/atoms/Chip';
import { JsonLd } from '@/components/atoms/JsonLd';
import SiteShell from '@/components/organisms/SiteShell';
import { AseanScreens } from '@/components/projects/AseanVisual';
import { HomeLabAccess, HomeLabVisual } from '@/components/projects/HomeLabVisual';
import { NexArtaFlow } from '@/components/projects/NexArtaVisual';
import ProjectScreen from '@/components/projects/ProjectScreen';
import ProjectVisual from '@/components/projects/ProjectVisual';
import projects, { getNextProject, getProject, type Project } from '@/data/projects';
import { siteConfig } from '@/lib/site';
import { breadcrumbSchema, projectSchema } from '@/lib/structured-data';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const url = `/projects/${project.slug}`;
  const images = [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.title }];

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      siteName: siteConfig.name,
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      images,
    },
  };
}

function MainVisual({ project }: { project: Project }) {
  const { mainShot, slug } = project;

  if (mainShot) {
    return (
      <>
        <div className="overflow-hidden rounded-2xl md:hidden">
          <ProjectVisual slug={slug} />
        </div>
        <ProjectScreen desktop={mainShot} preloadOnDesktop className="hidden md:block" />
      </>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl">
      {slug === 'asean-youth-carbon-bank' && <AseanScreens />}
      {slug === 'nexarta' && <NexArtaFlow />}
      {slug === 'home-lab' && <HomeLabVisual />}
    </div>
  );
}

function StoryPart({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <section>
      <h2 className="text-xl font-semibold">{title}</h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-body mt-2">
          {paragraph}
        </p>
      ))}
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  return (
    <SiteShell>
      <JsonLd
        data={[
          projectSchema(project),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: project.title, url: `/projects/${project.slug}` },
          ]),
        ]}
      />
      <article className="section-shell space-y-8 pt-4 pb-10 xl:space-y-10 xl:pt-10 xl:pb-14">
        <header>
          <Link href="/#projects" className="text-link text-sm">
            All projects
          </Link>
          <h1 className="mt-2 text-3xl font-semibold text-balance">{project.title}</h1>
          <p className="text-body mt-3 max-w-3xl">{project.summary}</p>
          {(project.links.length > 0 || project.note) && (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              {project.links.map((link) => (
                <ButtonLink
                  key={link.href}
                  href={link.href}
                  external
                  variant={link.primary ? 'primary' : 'secondary'}
                >
                  {link.label}
                </ButtonLink>
              ))}
              {project.note && <p className="text-muted text-sm">{project.note}</p>}
            </div>
          )}
        </header>

        <MainVisual project={project} />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,42.5rem)] lg:gap-12 xl:gap-30">
          <dl className="space-y-5">
            <div>
              <dt className="text-muted text-sm">Type</dt>
              <dd className="mt-1 font-medium">{project.kind}</dd>
            </div>
            <div>
              <dt className="text-muted text-sm">Period</dt>
              <dd className="mt-1 font-medium">{project.period}</dd>
            </div>
            <div>
              <dt className="text-muted text-sm">Built with</dt>
              <dd className="mt-2">
                <ChipList items={project.stack} label="Built with" />
              </dd>
            </div>
            {project.copyright && (
              <div>
                <dt className="text-muted text-sm">Copyright</dt>
                <dd className="text-body mt-1 max-w-md text-sm/relaxed">{project.copyright}</dd>
              </div>
            )}
          </dl>

          <div className="space-y-7">
            <StoryPart title="Problem" paragraphs={[project.problem]} />
            <StoryPart title="What I built" paragraphs={project.built} />
            <StoryPart title="Result" paragraphs={[project.result]} />
          </div>
        </div>

        {project.gallery && (
          <ProjectScreen
            {...project.gallery}
            className={project.gallery.mobile ? undefined : 'hidden md:block'}
          />
        )}

        {project.slug === 'home-lab' && (
          <section>
            <h2 className="mb-3 text-xl font-semibold">How it is reached</h2>
            <HomeLabAccess />
          </section>
        )}

        <nav
          aria-label="Next project"
          className="card-surface relative flex flex-col gap-x-6 gap-y-2 p-5 transition-colors hover:border-slate-400 sm:flex-row sm:items-center sm:justify-between dark:hover:border-neutral-600"
        >
          <div>
            <p className="text-muted text-sm">Next project</p>
            <p className="mt-1 text-xl font-semibold">{next.title}</p>
          </div>
          <Link
            href={`/projects/${next.slug}`}
            className="text-link text-sm after:absolute after:inset-0 after:rounded-2xl"
          >
            {next.readLabel}
          </Link>
        </nav>
      </article>
    </SiteShell>
  );
}
