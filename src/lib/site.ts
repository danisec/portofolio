export const siteConfig = {
  name: 'Dani Aprilyanto',
  shortName: 'Dani A.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://daniaprilyanto.my.id',
  role: 'Full-stack web developer',
  title: 'Dani Aprilyanto, full-stack web developer',
  locale: 'en_US',
  language: 'en',
  location: 'Tangerang Selatan, Indonesia (GMT+7)',
  email: 'hello@daniaprilyanto.my.id',
  availability: 'Available for hire',
  description:
    'Full-stack web developer in Indonesia. I turn report cards, evaluations and receipts into web apps with Laravel, React and Next.js, then deploy and run them.',
  keywords: [
    'Dani Aprilyanto',
    'Full-stack web developer',
    'Laravel developer',
    'React developer',
    'Next.js developer',
    'TypeScript',
    'Web developer Indonesia',
  ],
  social: {
    github: 'https://github.com/danisec',
    linkedin: 'https://www.linkedin.com/in/dani-aprilyanto',
  },
  resumePdf: '/resume/resume-dani-aprilyanto.pdf',
  ogImage: '/opengraph-image',
} as const;
