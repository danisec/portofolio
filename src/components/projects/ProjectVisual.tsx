import type { ProjectSlug } from '@/data/projects';
import EReportVisual from './EReportVisual';
import KinerjaPlusVisual from './KinerjaPlusVisual';
import SimObeVisual from './SimObeVisual';

// Phone stand-ins for the main screenshot on project pages, where the full screen is too small to read.
const visuals: Partial<Record<ProjectSlug, React.ComponentType>> = {
  kinerjaplus: KinerjaPlusVisual,
  'sim-obe': SimObeVisual,
  'e-report-erenos': EReportVisual,
};

function ProjectVisual({ slug }: { slug: ProjectSlug }) {
  const Visual = visuals[slug];
  return Visual ? <Visual /> : null;
}

export default ProjectVisual;
