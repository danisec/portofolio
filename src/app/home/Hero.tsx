import Image from 'next/image';
import ButtonLink from '@/components/atoms/ButtonLink';
import Highlight from '@/components/atoms/Highlight';
import hero from '@/data/hero';
import { coreToolkit } from '@/data/stack';
import { siteConfig } from '@/lib/site';

const contactLinks = [
  { label: 'Email', href: `mailto:${siteConfig.email}` },
  { label: 'LinkedIn', href: siteConfig.social.linkedin },
  { label: 'GitHub', href: siteConfig.social.github },
];

const [beforeHighlight, afterHighlight] = hero.headline.split(hero.headlineHighlight);

function Hero() {
  return (
    <section
      id="overview"
      aria-labelledby="overview-title"
      className="border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="section-shell space-y-10 pt-6 pb-10 xl:pt-12 xl:pb-14">
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_16rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="flex flex-col">
            <p className="text-muted text-sm xl:text-base">{siteConfig.role}</p>
            <h1
              id="overview-title"
              className="mt-3 max-w-xl text-3xl leading-tight font-semibold tracking-tight text-balance xl:mt-4 xl:text-5xl xl:leading-[1.1]"
            >
              {beforeHighlight}
              <Highlight>{hero.headlineHighlight}</Highlight>
              {afterHighlight}
            </h1>
            <p className="text-body mt-5 max-w-3xl text-pretty xl:mt-7">{hero.subheadline}</p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row md:order-1">
              <ButtonLink href="/#projects">See projects</ButtonLink>
              <ButtonLink href="/resume" variant="secondary">
                View resume
              </ButtonLink>
            </div>

            <ul className="mt-6 max-w-3xl list-disc space-y-2 pl-5 text-pretty marker:text-blue-600 dark:marker:text-blue-400">
              {hero.proofPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <ul className="mt-4 flex gap-6 text-sm md:order-2">
              {contactLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-link"
                    {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
                  >
                    {label}
                    {!href.startsWith('mailto:') && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-surface p-5">
            <Image
              src={hero.image}
              alt={hero.alt}
              width={1412}
              height={1412}
              sizes="(min-width: 80rem) 312px, (min-width: 48rem) 216px, calc(100vw - 72px)"
              priority
              className="aspect-square w-full rounded-xl object-cover"
            />
            <p className="mt-4 text-xl font-semibold">{siteConfig.name}</p>
            <p className="text-body mt-1 text-sm">{siteConfig.role}</p>
            <p className="text-muted mt-1 text-sm">{siteConfig.location}</p>
          </div>
        </div>

        <div className="card-surface hidden p-5 md:block">
          <h2 className="text-muted text-sm font-medium">Core toolkit</h2>
          <ul className="mt-3 grid grid-cols-4 gap-x-6 gap-y-3 xl:flex xl:justify-between">
            {coreToolkit.map(({ name, Icon }) => (
              <li key={name} className="flex items-center gap-2 text-sm font-medium">
                <span aria-hidden="true">
                  <Icon $className="size-6" />
                </span>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero;
