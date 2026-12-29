import clsx from 'clsx';
import Chip from '@/components/atoms/Chip';
import LogoTile from '@/components/atoms/LogoTile';
import BriefcaseIcon from '@/components/atoms/svg/Briefcase';
import Section from '@/components/molecules/Section';
import experiences from '@/data/experiences';

function Experience() {
  return (
    <Section id="experience" title="Experience" Icon={BriefcaseIcon}>
      <ol className="space-y-6">
        {experiences.map((job, index) => (
          <li key={job.id} className="relative xl:pl-8">
            {index < experiences.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-14 -bottom-14 left-[5px] hidden w-px bg-slate-300 xl:block dark:bg-neutral-700"
              />
            )}
            <span
              aria-hidden="true"
              className={clsx(
                'absolute top-11 left-0 hidden size-[11px] rounded-full xl:block',
                index === 0 ? 'bg-blue-600 dark:bg-blue-400' : 'bg-slate-400 dark:bg-neutral-500',
              )}
            />
            <article className="card-surface p-4 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex gap-3">
                  <LogoTile src={job.logo} alt="" />
                  <div>
                    <h3 className="text-xl font-semibold">{job.institution}</h3>
                    <p className="text-body mt-0.5 text-sm">{job.title}</p>
                    <p className="text-muted mt-0.5 text-sm">{job.location}</p>
                  </div>
                </div>
                <Chip>{job.period}</Chip>
              </div>
              <p className="text-body mt-4 text-base sm:text-sm">{job.summary}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base marker:text-slate-500 sm:text-sm dark:marker:text-neutral-400">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export default Experience;
