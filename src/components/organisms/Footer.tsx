import { siteConfig } from '@/lib/site';

function Footer() {
  return (
    <footer className="border-t border-zinc-200 pb-20 lg:pb-0 dark:border-zinc-800">
      <div className="section-shell py-5">
        <p className="text-muted text-sm">
          &copy; {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
