import SocialLinks from '@/components/molecules/SocialLinks';
import Footer from '@/components/organisms/Footer';
import Header from '@/components/organisms/Header';
import Sidebar from '@/components/organisms/Sidebar';
import TabBar from '@/components/organisms/TabBar';

function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:items-start 2xl:grid-cols-[13rem_minmax(0,1fr)_13rem]">
        <div className="sticky top-0 hidden h-dvh overflow-y-auto border-r border-zinc-200 lg:block dark:border-zinc-800">
          <Sidebar />
        </div>

        <div className="flex min-h-dvh min-w-0 flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>

        <aside
          aria-label="Profiles"
          className="sticky top-0 hidden h-dvh flex-col justify-center gap-4 border-l border-zinc-200 px-4 2xl:flex dark:border-zinc-800"
        >
          <p className="text-muted text-sm font-semibold">Connect</p>
          <SocialLinks />
        </aside>
      </div>

      <TabBar />
    </>
  );
}

export default SiteShell;
