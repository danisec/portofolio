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
      'Young people across ASEAN earn points for green actions and redeem them for rewards. I built the member app, the staff panel and the API behind them.',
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
      'Points can be traded for rewards, which makes fake accounts tempting. The operations team also needed one place to run events, orders and payments.',
    built: [
      'A member app with a wallet that tracks every point, a shop, a community, and events with QR check-in.',
      'A staff panel for events, orders, payments and the points ledger. Its fraud page groups accounts that share a device or IP address, and staff decide which points to take back.',
    ],
    result:
      'The platform is live. More than 200 automated test files check each change, and daily database backups are kept for 14 days.',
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
      'Photograph a receipt and it becomes a categorized transaction. Made for small business owners in Indonesia who want to see where their money goes.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    readLabel: 'Read about NexArta',
    links: [{ label: 'Open nexarta.id', href: 'https://nexarta.id', primary: true }],
    note: 'Free account available',
    problem:
      'Busy owners have little time to type in every receipt, and raw numbers do not explain what changed.',
    built: [
      'A scanner that reads the merchant, amount and category from a photo, then lets the user check them before saving.',
      'Spending explained in plain language, with the reasoning behind each conclusion. Users can connect their own OpenAI, Anthropic or Google key.',
      'Budgets, savings goals, reports to export and two-factor login.',
    ],
    result:
      'The app is live with subscription billing, several currencies, and English and Indonesian versions. It can be installed on a phone.',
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
      'Teachers are scored by themselves, their peers and their supervisor. The app turns those scores into one ranking and shows the weight of every criterion.',
    stack: ['Laravel', 'MySQL', 'Tailwind CSS'],
    readLabel: 'Read about KinerjaPlus',
    links: [{ label: 'View code', href: 'https://github.com/danisec/kinerjaplus' }],
    note: 'The app itself is private.',
    copyright:
      'Registered in Indonesia in 2025 as a computer program. Created with my thesis supervisor, held by Universitas Pembangunan Jaya.',
    problem: "Paper appraisals were subjective and could rest on one manager's opinion.",
    built: [
      'Weighting with the Analytical Hierarchy Process: criteria are compared in pairs, and comparisons that contradict each other are flagged before results are accepted.',
      'An approval step for school leaders and the foundation, and separate access for eight staff roles.',
    ],
    result:
      'School leaders get a ranking they can explain, and can compare performance across academic periods.',
    mainShot: kinerjaplusComparison,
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
    kind: 'Full-stack web application',
    period: 'Jul to Aug 2024',
    summary:
      'Shows whether university courses deliver the outcomes accreditation asks for, using grades that staff import from Excel.',
    stack: ['Laravel', 'MySQL', 'Tailwind CSS'],
    readLabel: 'Read about SIM-OBE',
    links: [],
    note: 'The app is private.',
    problem:
      'Reviewers want evidence that each course teaches what it promises. In spreadsheets, every score is calculated and checked by hand.',
    built: [
      'A map from courses to program outcomes, with weights for participation, projects, assignments, quizzes and exams.',
      'A bulk import that validates the file. If anything fails, no partial data is saved.',
    ],
    result:
      'Staff no longer calculate outcome scores by hand. Each score lands in a band, from exemplary to unsatisfactory, so reviewers can read it at a glance.',
    mainShot: simObeCourseMap,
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
      'Teachers enter grades, attendance and conduct once. The app turns them into a finished report card for each student.',
    stack: ['Laravel', 'MySQL', 'Tailwind CSS'],
    readLabel: 'Read about E-Report Erenos',
    links: [],
    note: 'The app is private.',
    problem: 'The school kept its records on paper, so every report was compiled by hand.',
    built: [
      'One app for student records, schedules, daily attendance and scores, with separate access for administrators, teachers and students.',
      'Charts of enrollment, average scores and attendance for school leaders.',
      'I gathered requirements with the academic and IT teams, then trained the people who use it.',
    ],
    result: 'Reports export as print-ready A4 PDFs, with no manual compiling.',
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
      'Eleven isolated systems on one physical server run my apps, files, documents and DNS, with no inbound ports open to the internet.',
    stack: ['Proxmox', 'Docker', 'Ansible', 'Ubuntu Server'],
    readLabel: 'Read about the home lab',
    links: [],
    problem:
      'I wanted to replace paid cloud subscriptions and get daily practice running real systems.',
    built: [
      'A strict firewall that allows only the traffic each service needs, plus single sign-on, shared storage and a private app registry.',
      'Setup scripts in Ansible, so every new machine is configured the same way.',
    ],
    result:
      'Hardware I own replaces those subscriptions. When one system stops, the others keep running.',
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
