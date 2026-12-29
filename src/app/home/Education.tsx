import Chip from '@/components/atoms/Chip';
import LogoTile from '@/components/atoms/LogoTile';
import GraduationIcon from '@/components/atoms/svg/Graduation';
import CertificatePreview from '@/components/molecules/CertificatePreview';
import Section from '@/components/molecules/Section';
import educations, { certificates } from '@/data/educations';

function Education() {
  return (
    <Section id="education" title="Education" Icon={GraduationIcon}>
      <ul className="grid gap-6 md:grid-cols-2">
        {educations.map((education) => (
          <li key={education.id} className="card-surface flex flex-col p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex gap-3">
                <LogoTile src={education.logo} alt="" />
                <div>
                  <h3 className="text-xl font-semibold">{education.institution}</h3>
                  <p className="text-body mt-0.5 text-sm">{education.title}</p>
                </div>
              </div>
              <Chip>{education.period}</Chip>
            </div>
            <p className="text-body mt-4 text-base sm:text-sm">{education.summary}</p>
            {education.certificate && (
              <CertificatePreview certificate={education.certificate} className="mt-2 self-start" />
            )}
          </li>
        ))}
      </ul>

      <h3 id="certificates-title" className="mt-10 mb-4 text-xl font-semibold">
        Certificates
      </h3>
      <ul
        aria-labelledby="certificates-title"
        className="card-surface divide-y divide-slate-200 px-4 sm:px-6 dark:divide-neutral-800"
      >
        {certificates.map((certificate) => (
          <li
            key={certificate.name}
            className="flex flex-col gap-x-6 pt-3 pb-1 sm:flex-row sm:items-center sm:justify-between sm:py-2"
          >
            <div>
              <p className="font-medium">{certificate.name}</p>
              <p className="text-muted text-sm">
                {certificate.issuer}, {certificate.issued}
              </p>
            </div>
            <CertificatePreview certificate={certificate} className="self-start sm:self-center" />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default Education;
