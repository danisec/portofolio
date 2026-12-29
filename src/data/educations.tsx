export interface Certificate {
  name: string;
  issuer: string;
  issued: string;
  image: { src: string; width: number; height: number; alt: string };
  source: { label: string; url: string };
}

interface EducationItem {
  id: string;
  institution: string;
  logo: string;
  title: string;
  period: string;
  summary: string;
  certificate?: Certificate;
}

const educations: EducationItem[] = [
  {
    id: 'upj',
    institution: 'Universitas Pembangunan Jaya',
    logo: '/images/logo/upj.png',
    title: "Informatics, bachelor's degree",
    period: '2020 to 2024',
    summary:
      'GPA 3.61 of 4.00. My thesis applied the Analytical Hierarchy Process to teacher evaluation and became KinerjaPlus, registered in 2025 as a copyrighted computer program.',
  },
  {
    id: 'hacktiv8',
    institution: 'Hacktiv8',
    logo: '/images/logo/hacktiv8.png',
    title: 'React and React Native, independent study',
    period: 'Aug to Dec 2022',
    summary:
      "A 1,062-hour program under Kampus Merdeka, Indonesia's national student program. It covered modern JavaScript, React, Redux, React Native and server-side rendering with Next.js.",
    certificate: {
      name: 'React and React Native Basics',
      issuer: 'Hacktiv8 and Kampus Merdeka',
      issued: 'Dec 2022',
      image: {
        src: '/images/certificates/hacktiv8-react-native.webp',
        width: 1800,
        height: 1274,
        alt: 'Kampus Merdeka certificate, in Indonesian, for completing React and React Native Basics at Hacktiv8 from 18 August to 16 December 2022',
      },
      source: {
        label: 'Open the original on GitHub',
        url: 'https://github.com/danisec/hacktiv8-react/blob/main/6.%20Certificate/Graduation%20Certification.pdf',
      },
    },
  },
];

function freeCodeCampCertificate(name: string, slug: string, issued: string, date: string) {
  return {
    name,
    issuer: 'freeCodeCamp',
    issued,
    image: {
      src: `/images/certificates/${slug}.webp`,
      width: 1800,
      height: 1189,
      alt: `freeCodeCamp certificate for completing ${name} on ${date}, about 300 hours of work`,
    },
    source: {
      label: 'Verify on freeCodeCamp',
      url: `https://www.freecodecamp.org/certification/fcc0951f900-06f3-450e-86b8-6a6f5e3f9f30/${slug}`,
    },
  };
}

export const certificates: Certificate[] = [
  freeCodeCampCertificate(
    'Front-End Development Libraries',
    'front-end-development-libraries',
    'Jan 2023',
    'January 3, 2023',
  ),
  freeCodeCampCertificate(
    'JavaScript Algorithms and Data Structures',
    'javascript-algorithms-and-data-structures',
    'Dec 2022',
    'December 27, 2022',
  ),
  freeCodeCampCertificate(
    'Responsive Web Design',
    'responsive-web-design',
    'Jul 2022',
    'July 9, 2022',
  ),
  {
    name: 'Networking Essentials',
    issuer: 'Cisco Networking Academy',
    issued: 'May 2022',
    image: {
      src: '/images/certificates/networking-essentials.webp',
      width: 1800,
      height: 1273,
      alt: 'Cisco Networking Academy certificate for completing Networking Essentials, dated 25 May 2022',
    },
    source: {
      label: 'Open the original on Google Drive',
      url: 'https://drive.google.com/file/d/1ayf8gPpRohF1GcPjFl9uJT7goYLJOpa9/view',
    },
  },
];

export default educations;
