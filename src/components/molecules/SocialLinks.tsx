import ArrowUpRight from '@/components/atoms/svg/ArrowUpRight';
import GithubIcon from '@/components/atoms/svg/Github';
import LinkedInIcon from '@/components/atoms/svg/LinkedIn';
import { siteConfig } from '@/lib/site';

const links = [
  { href: siteConfig.social.linkedin, Icon: LinkedInIcon, label: 'LinkedIn' },
  { href: siteConfig.social.github, Icon: GithubIcon, label: 'GitHub' },
];

function SocialLinks() {
  return (
    <ul className="flex flex-col gap-1">
      {links.map(({ href, Icon, label }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="text-muted flex min-h-11 items-center gap-3 rounded-xl border border-transparent px-3 text-sm font-medium transition-colors hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200 dark:hover:bg-neutral-900 dark:hover:text-white dark:active:bg-neutral-800"
          >
            <span aria-hidden="true">
              <Icon $className="size-5" />
            </span>
            {label}
            <span className="sr-only"> (opens in a new tab)</span>
            <span aria-hidden="true" className="ml-auto">
              <ArrowUpRight />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
