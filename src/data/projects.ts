export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export type ProjectSlug =
  | 'asean-youth-carbon-bank'
  | 'nexarta'
  | 'kinerjaplus'
  | 'sim-obe'
  | 'e-report-erenos'
  | 'home-lab';

export interface Project {
  slug: ProjectSlug;
  title: string;
  kind: string;
  period: string;
  summary: string;
  stack: string[];
  readLabel: string;
  links: ProjectLink[];
  note?: string;
  copyright?: string;
  problem: string;
  built: string[];
  result: string;
  thumbnail?: Shot;
  mainShot?: Shot;
  gallery?: { desktop: Shot; mobile?: Shot };
}

const image = (file: string, width: number, height: number, alt: string): Shot => ({
  src: `/images/projects/${file}.webp`,
  width,
  height,
  alt,
});

const nexartaTransactions = image(
  'nexarta-transactions',
  2304,
  1440,
  'NexArta transaction list with the new receipt at the top',
);

const kinerjaplusRanking = image(
  'kinerjaplus-ranking',
  2304,
  1216,
  'KinerjaPlus redesign: ranking of six sample teachers beside results waiting for approval',
);

const simObeScores = image(
  'sim-obe-scores',
  2304,
  1216,
  'SIM-OBE redesign: four learning outcomes with a marker showing where each score falls in the bands',
);

// The two screens above are 2304x1216. Thumbnails use copies with the page background continued to 16:10.
const kinerjaplusThumbnail = image('kinerjaplus-ranking-thumb', 2304, 1440, kinerjaplusRanking.alt);

const simObeThumbnail = image('sim-obe-scores-thumb', 2304, 1440, simObeScores.alt);

const kinerjaplusComparison = image(
  'kinerjaplus-comparison',
  2304,
  1216,
  'KinerjaPlus redesign: pairwise comparison of three criteria with the resulting weights and a consistency ratio of 0.025',
);

const simObeCourseMap = image(
  'sim-obe-course-map',
  2304,
  1216,
  'SIM-OBE redesign: seven courses against four learning outcomes, with darker cells for higher scores',
);

const eReportPrint = image(
  'e-report-print',
  2304,
  1440,
  'E-Report redesign: report card preview beside the class, student and data checks',
);

const projects: Project[] = [
  {
    slug: 'asean-youth-carbon-bank',
    title: 'ASEAN Youth Carbon Bank',
    kind: 'Full-stack web application',
    period: 'Jul to Sep 2026',
    summary:
      'Young people across ASEAN earn points for green actions and redeem them for rewards. I built the member app, the staff panel and the API, with QR check-in at events and a page that finds accounts farming points.',
    stack: ['React', 'TypeScript', 'Fastify', 'Prisma', 'PostgreSQL'],
    readLabel: 'Read about ASEAN Youth Carbon Bank',
    links: [
      {
        label: 'Visit aseanyouthcarbonbank.com',
        href: 'https://aseanyouthcarbonbank.com',
        primary: true,
      },
    ],
    note: 'Account required',
    problem:
      'Members needed a way to earn and redeem points for green actions. The operations team needed tools to run events, rewards and payments.',
    built: [
      'A member app with a points wallet, shop, community and events. Members check in with a QR ticket.',
      'A staff panel for events, orders, payments and the points ledger. Its fraud page groups accounts that share a device or IP address. Staff decide which points to take back, one redemption at a time.',
    ],
    result:
      'Live at aseanyouthcarbonbank.com. More than 200 automated test files check each change. Database backups run daily and are kept for 14 days.',
    gallery: {
      desktop: image(
        'asean-fraud-review',
        1920,
        667,
        'Fraud review page explaining how to read groups of accounts that share an IP address or device',
      ),
    },
  },
  {
    slug: 'nexarta',
    title: 'NexArta',
    kind: 'Personal project',
    period: 'May 2026 to now',
    summary:
      'Photograph a receipt and it becomes a categorized transaction. The app explains spending in plain language, and users can bring their own OpenAI, Anthropic or Google key.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    readLabel: 'Read about NexArta',
    links: [{ label: 'Open nexarta.id', href: 'https://nexarta.id', primary: true }],
    note: 'Free account available',
    problem:
      'Typing in every receipt by hand takes time, and raw numbers do not explain where the money went.',
    built: [
      'A receipt scanner that fills in merchant, amount and category.',
      'Budgets, savings goals, reports to export and two-factor login. Users can connect their own AI provider.',
    ],
    result:
      'Live at nexarta.id with subscription billing, several currencies, and English and Indonesian versions.',
    thumbnail: nexartaTransactions,
    gallery: {
      desktop: nexartaTransactions,
      mobile: image(
        'nexarta-transactions-mobile',
        1170,
        1240,
        'NexArta transaction list on a phone with the new receipt at the top',
      ),
    },
  },
  {
    slug: 'kinerjaplus',
    title: 'KinerjaPlus',
    kind: 'Thesis project',
    period: 'Sep 2023 to Jul 2024',
    summary:
      'Teachers are scored by themselves, their peers and their supervisor. The app flags weightings that contradict each other, then sends results through approval.',
    stack: ['Laravel', 'MySQL', 'Tailwind CSS'],
    readLabel: 'Read about KinerjaPlus',
    links: [{ label: 'View code', href: 'https://github.com/danisec/kinerjaplus' }],
    note: 'The app itself is private.',
    copyright:
      'Registered in Indonesia in 2025 as a computer program. Created with my thesis supervisor, held by Universitas Pembangunan Jaya.',
    problem: "Paper appraisals were subjective and could rest on one manager's opinion.",
    built: [
      'Assessment from three sides: the teacher, their peers and their supervisor.',
      'Weighting with the Analytical Hierarchy Process, an approval step, and access rules for eight staff roles.',
    ],
    result:
      'A ranking that shows the weight behind each criterion. Weightings that contradict each other are flagged before results are accepted.',
    mainShot: kinerjaplusComparison,
    thumbnail: kinerjaplusThumbnail,
    gallery: {
      desktop: kinerjaplusRanking,
      mobile: image(
        'kinerjaplus-ranking-mobile',
        720,
        601,
        'KinerjaPlus redesign: ranking of six sample teachers',
      ),
    },
  },
  {
    slug: 'sim-obe',
    title: 'SIM-OBE',
    kind: 'Full-stack developer',
    period: 'Jul to Aug 2024',
    summary:
      'Shows whether university courses deliver the outcomes accreditation asks for. Staff import grades from Excel, and a failed import leaves nothing half-saved.',
    stack: ['Laravel', 'MySQL', 'Tailwind CSS'],
    readLabel: 'Read about SIM-OBE',
    links: [],
    note: 'The app is private.',
    problem:
      'Reviewers want evidence that each course delivers its learning outcomes. In spreadsheets, every score is calculated and checked by hand.',
    built: [
      'Staff link courses to outcomes and set how much each assessment counts.',
      'Grades come in from Excel. If an import fails, nothing is half-saved.',
    ],
    result:
      'The app calculates a score for each outcome and places it in a band, from exemplary to unsatisfactory.',
    mainShot: simObeCourseMap,
    thumbnail: simObeThumbnail,
    gallery: {
      desktop: simObeScores,
    },
  },
  {
    slug: 'e-report-erenos',
    title: 'E-Report Erenos',
    kind: 'Internship at Sekolah Erenos',
    period: 'Mar to Aug 2023',
    summary:
      'Grades, attendance and conduct go in once and come out as a print-ready A4 report card. I also trained the teachers and staff who used it.',
    stack: ['Laravel', 'MySQL', 'Tailwind CSS'],
    readLabel: 'Read about E-Report Erenos',
    links: [],
    note: 'The app is private.',
    problem: 'The school recorded student performance on paper.',
    built: [
      'Student records, schedules, attendance and grades in one app, with separate access for administrators, teachers and students.',
      'A report card built from those records, then training for the teachers and staff who used it.',
    ],
    result: 'Report cards export as print-ready A4 PDFs, so nobody has to compile them by hand.',
    thumbnail: eReportPrint,
    mainShot: eReportPrint,
    gallery: {
      desktop: image(
        'e-report-grades',
        2304,
        1440,
        'E-Report redesign: grade entry with one student below the pass mark highlighted',
      ),
      mobile: image(
        'e-report-grades-mobile',
        712,
        654,
        'E-Report redesign: grade entry with one student below the pass mark highlighted',
      ),
    },
  },
  {
    slug: 'home-lab',
    title: 'Home lab',
    kind: 'Personal infrastructure',
    period: 'Jun 2025 to now',
    summary:
      'Nine isolated systems on one physical server host my apps, files, documents and DNS. I reach them over an encrypted private network, with no inbound ports open to the internet.',
    stack: ['Proxmox', 'Docker', 'Ansible', 'Ubuntu Server'],
    readLabel: 'Read about the home lab',
    links: [],
    problem:
      'I wanted to replace paid cloud subscriptions and get daily practice running real systems.',
    built: [
      'Nine isolated systems with a strict firewall, single sign-on, shared storage and a private app registry.',
      'Ansible sets up new systems the same way each time.',
    ],
    result:
      'Files, documents, apps and DNS run on hardware I control. When one system stops, the others keep running.',
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

export default projects;
