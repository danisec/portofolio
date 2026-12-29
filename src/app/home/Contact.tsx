import ButtonLink from '@/components/atoms/ButtonLink';
import EmailIcon from '@/components/atoms/svg/Email';
import CopyEmailButton from '@/components/molecules/CopyEmailButton';
import Section from '@/components/molecules/Section';
import { siteConfig } from '@/lib/site';

function Contact() {
  return (
    <Section id="contact" title="Contact" Icon={EmailIcon}>
      <div className="card-surface p-4 sm:p-7">
        <div className="flex items-center gap-2">
          <p className="sx:text-lg min-w-0 text-[0.9375rem] font-semibold break-words select-all sm:text-xl">
            {siteConfig.email}
          </p>
          <CopyEmailButton />
        </div>
        <p className="text-body mt-1">
          Email me about a role or a project. I am available for full-time and freelance work.
        </p>
        <div className="mt-5 flex flex-col sm:flex-row">
          <ButtonLink href={`mailto:${siteConfig.email}`}>Email me</ButtonLink>
        </div>
      </div>
    </Section>
  );
}

export default Contact;
