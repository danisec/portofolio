import BriefcaseIcon from '@/components/atoms/svg/Briefcase';
import CommandIcon from '@/components/atoms/svg/Command';
import DocumentIcon from '@/components/atoms/svg/Document';
import EmailIcon from '@/components/atoms/svg/Email';
import GraduationIcon from '@/components/atoms/svg/Graduation';
import HomeIcon from '@/components/atoms/svg/Home';
import RocketIcon from '@/components/atoms/svg/Rocket';

export interface NavItem {
  id: string;
  href: string;
  label: string;
  shortLabel?: string;
  Icon: React.ComponentType<{ $className?: string }>;
  inTabBar: boolean;
}

const navigation: NavItem[] = [
  {
    id: 'overview',
    href: '/#overview',
    label: 'Overview',
    shortLabel: 'Home',
    Icon: HomeIcon,
    inTabBar: true,
  },
  { id: 'projects', href: '/#projects', label: 'Projects', Icon: RocketIcon, inTabBar: true },
  {
    id: 'experience',
    href: '/#experience',
    label: 'Experience',
    Icon: BriefcaseIcon,
    inTabBar: true,
  },
  {
    id: 'education',
    href: '/#education',
    label: 'Education',
    Icon: GraduationIcon,
    inTabBar: false,
  },
  { id: 'stack', href: '/#stack', label: 'Stack', Icon: CommandIcon, inTabBar: true },
  { id: 'contact', href: '/#contact', label: 'Contact', Icon: EmailIcon, inTabBar: true },
  { id: 'resume', href: '/resume', label: 'Resume', Icon: DocumentIcon, inTabBar: false },
];

export const sectionIds = navigation
  .filter((item) => item.href.startsWith('/#'))
  .map((item) => item.id);

export default navigation;
