import Image from 'next/image';
import type { Project, Shot } from '@/data/projects';
import { AseanCardVisual } from './AseanVisual';
import { HomeLabVisual } from './HomeLabVisual';

function ScreenThumbnail({ shot }: { shot: Shot }) {
  return (
    <div className="bg-slate-200 p-4 sm:p-5 dark:bg-neutral-800">
      {/* sizes asks for about 1.5x the drawn width: the small interface text blurs at 1x. */}
      <Image
        {...shot}
        alt={shot.alt}
        sizes="(min-width: 80rem) 800px, (min-width: 48rem) 65vw, 120vw"
        className="aspect-[16/10] h-auto w-full rounded-lg object-contain"
      />
    </div>
  );
}

function ProjectThumbnail({ project }: { project: Project }) {
  if (project.thumbnail) return <ScreenThumbnail shot={project.thumbnail} />;
  return project.slug === 'home-lab' ? <HomeLabVisual isThumbnail /> : <AseanCardVisual />;
}

export default ProjectThumbnail;
