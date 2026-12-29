import Link from 'next/link';
import clsx from 'clsx';
import Chip, { ChipList } from '@/components/atoms/Chip';
import RocketIcon from '@/components/atoms/svg/Rocket';
import Section from '@/components/molecules/Section';
import ProjectThumbnail from '@/components/projects/ProjectThumbnail';
import projects, { type Project, type ProjectSlug } from '@/data/projects';

// First and last cards span both columns on wide screens; the four between them pair up.
const wideCards: ProjectSlug[] = ['asean-youth-carbon-bank', 'home-lab'];

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  const liveLink = project.slug === 'nexarta' ? project.links[0] : undefined;

  return (
    <article
      className={clsx(
        'card-surface group relative flex h-full flex-col overflow-hidden transition-colors hover:border-slate-400 dark:hover:border-neutral-600',
        // Matches the width of one paired card below: half the grid, less half the gap and the border.
        wide && 'xl:grid xl:grid-cols-[calc(50%-13px)_minmax(0,1fr)]',
      )}
    >
      <ProjectThumbnail slug={project.slug} />

      <div
        className={clsx(
          'flex flex-1 flex-col gap-4 p-4 sm:p-5',
          wide && 'xl:justify-center xl:px-7',
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <div>
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="text-muted mt-1 text-sm">{project.kind}</p>
          </div>
          <Chip>{project.period}</Chip>
        </div>

        <p
          className={clsx('text-body text-sm/relaxed text-pretty', wide && 'min-[90rem]:text-base')}
        >
          {project.summary}
        </p>

        <ChipList items={project.stack} label={`Built with, ${project.title}`} />

        <p className={clsx('flex flex-wrap gap-x-6 text-sm', !wide && 'mt-auto')}>
          <Link
            href={`/projects/${project.slug}`}
            className="text-link after:absolute after:inset-0 after:rounded-2xl"
          >
            {project.readLabel}
          </Link>
          {liveLink && (
            <a
              href={liveLink.href}
              target="_blank"
              rel="noreferrer"
              className="text-link relative z-10"
            >
              {liveLink.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </p>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      Icon={RocketIcon}
      description="Open a project for the problem, what I built, and full screens."
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => {
          const wide = wideCards.includes(project.slug);

          return (
            <li key={project.slug} className={clsx(wide && 'xl:col-span-2')}>
              <ProjectCard project={project} wide={wide} />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export default Projects;
