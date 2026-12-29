import type { ProjectSlug } from '@/data/projects';
import AseanThumbnail from './thumbnails/AseanThumbnail';
import EReportThumbnail from './thumbnails/EReportThumbnail';
import HomeLabThumbnail from './thumbnails/HomeLabThumbnail';
import KinerjaPlusThumbnail from './thumbnails/KinerjaPlusThumbnail';
import NexArtaThumbnail from './thumbnails/NexArtaThumbnail';
import SimObeThumbnail from './thumbnails/SimObeThumbnail';

// Illustrations for the cards only. Project pages show the real screens.
const thumbnails: Record<ProjectSlug, React.ComponentType> = {
  'asean-youth-carbon-bank': AseanThumbnail,
  nexarta: NexArtaThumbnail,
  kinerjaplus: KinerjaPlusThumbnail,
  'sim-obe': SimObeThumbnail,
  'e-report-erenos': EReportThumbnail,
  'home-lab': HomeLabThumbnail,
};

function ProjectThumbnail({ slug }: { slug: ProjectSlug }) {
  const Thumbnail = thumbnails[slug];
  return <Thumbnail />;
}

export default ProjectThumbnail;
