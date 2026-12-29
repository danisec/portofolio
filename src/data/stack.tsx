import DockerStack from '@/components/atoms/svg/DockerStack';
import ExpressStack from '@/components/atoms/svg/ExpressStack';
import FastifyStack from '@/components/atoms/svg/FastifyStack';
import FigmaStack from '@/components/atoms/svg/Figma';
import GithubStack from '@/components/atoms/svg/Github';
import GitlabStack from '@/components/atoms/svg/GitlabStack';
import JenkinsStack from '@/components/atoms/svg/JenkinsStack';
import LaravelStack from '@/components/atoms/svg/LaravelStack';
import MysqlStack from '@/components/atoms/svg/MysqlStack';
import NextjsStack from '@/components/atoms/svg/NextjsStack';
import NodejsStack from '@/components/atoms/svg/NodejsStack';
import PodmanStack from '@/components/atoms/svg/PodmanStack';
import PostgresqlStack from '@/components/atoms/svg/PostgresqlStack';
import PrismaStack from '@/components/atoms/svg/PrismaStack';
import ProxmoxStack from '@/components/atoms/svg/ProxmoxStack';
import ReactStack from '@/components/atoms/svg/ReactStack';
import TailwindcssStack from '@/components/atoms/svg/TailwindcssStack';
import TypescriptStack from '@/components/atoms/svg/TypescriptStack';
import UbuntuStack from '@/components/atoms/svg/UbuntuStack';

export interface Tool {
  name: string;
  Icon: React.ComponentType<{ $className?: string }>;
}

interface StackGroup {
  name: string;
  tools: Tool[];
}

const react: Tool = { name: 'React', Icon: ReactStack };
const nextjs: Tool = { name: 'Next.js', Icon: NextjsStack };
const typescript: Tool = { name: 'TypeScript', Icon: TypescriptStack };
const tailwind: Tool = { name: 'Tailwind CSS', Icon: TailwindcssStack };
const laravel: Tool = { name: 'Laravel', Icon: LaravelStack };
const mysql: Tool = { name: 'MySQL', Icon: MysqlStack };
const postgresql: Tool = { name: 'PostgreSQL', Icon: PostgresqlStack };
const docker: Tool = { name: 'Docker', Icon: DockerStack };

export const coreToolkit: Tool[] = [
  react,
  nextjs,
  laravel,
  typescript,
  mysql,
  postgresql,
  docker,
  tailwind,
];

const stackGroups: StackGroup[] = [
  {
    name: 'Frontend',
    tools: [react, nextjs, typescript, tailwind],
  },
  {
    name: 'Backend and data',
    tools: [
      laravel,
      mysql,
      postgresql,
      { name: 'Node.js', Icon: NodejsStack },
      { name: 'Fastify', Icon: FastifyStack },
      { name: 'Express', Icon: ExpressStack },
      { name: 'Prisma', Icon: PrismaStack },
    ],
  },
  {
    name: 'Infrastructure',
    tools: [
      docker,
      { name: 'Podman', Icon: PodmanStack },
      { name: 'Proxmox', Icon: ProxmoxStack },
      { name: 'Jenkins', Icon: JenkinsStack },
      { name: 'Ubuntu Server', Icon: UbuntuStack },
    ],
  },
  {
    name: 'Working with a team',
    tools: [
      { name: 'GitHub', Icon: GithubStack },
      { name: 'GitLab', Icon: GitlabStack },
      { name: 'Figma', Icon: FigmaStack },
    ],
  },
];

export default stackGroups;
