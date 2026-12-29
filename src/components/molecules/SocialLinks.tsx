import GithubIcon from '@/components/atoms/svg/Github';
import LinkedInIcon from '@/components/atoms/svg/LinkedIn';
import { siteConfig } from '@/lib/site';

const links = [
  {
    href: siteConfig.social.linkedin,
    Icon: LinkedInIcon,
    label: 'LinkedIn',
    helper: 'Profile',
  },
  {
    href: siteConfig.social.github,
    Icon: GithubIcon,
    label: 'GitHub',
    helper: 'Code',
  },
];

function SocialLinks() {
  return (
    <ul className="flex flex-col gap-2">
      {links.map(({ href, Icon, label, helper }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl border border-slate-300 bg-slate-100 p-3 transition-colors hover:bg-slate-200 active:bg-slate-300 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:active:bg-neutral-600"
          >
            <span aria-hidden="true">
              <Icon $className="size-5" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-sm font-semibold">{label}</span>
              <span className="text-muted text-xs">{helper}</span>
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
