interface ExperienceItem {
  id: string;
  institution: string;
  logo: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: 'buildwithangga',
    institution: 'BuildWithAngga',
    logo: '/images/logo/buildwithangga.png',
    title: 'Backend Developer (Internship)',
    period: 'Sep 2025 to Feb 2026',
    location: 'Remote',
    summary: "Worked on course projects, learning material and the site's own code.",
    highlights: [
      'Built and maintained Next.js source projects used as case studies, including a digital village management system.',
      'Designed and built learning material for the Vibe Coding Next.js class, including a hospital dashboard project.',
      'Refactored existing Laravel code and ran manual QA across pages.',
      'Published articles with practical tips for developers.',
    ],
  },
  {
    id: 'erenos',
    institution: 'Sekolah Erenos',
    logo: '/images/logo/erenos.png',
    title: 'Website Developer (Internship)',
    period: 'Feb to Aug 2023',
    location: 'Tangerang Selatan',
    summary:
      "Built E-Report Erenos, the school's reporting system, with Laravel 9, Blade and MySQL.",
    highlights: [
      'Designed the database for students, teachers, subjects, attendance and grades.',
      'Added role-based access, with a dashboard for administrators, teachers and students.',
      'Turned grades and attendance into finished report cards automatically.',
      'Gathered requirements with the academic and IT teams, and improved the system from user feedback.',
      'Trained teachers and staff to use it.',
    ],
  },
];

export default experiences;
