import type { Metadata } from 'next';
import Closing from '@/components/Closing';
import { PageTitle } from '@/components/Reveal';
import RoadmapStory from '@/components/RoadmapStory';

export const metadata: Metadata = { title: 'Roadmap' };

export default function RoadmapPage() {
  return (
    <>
      <PageTitle
        tag="Roadmap"
        title="Next: the ERP that runs from the site, not the office."
        lede="The data that decides profit is created on site, by people who won't sit at an office ERP. Scroll through six chapters, each a problem clients raise every week and how Buildora will answer it."
      />
      <p className="wrap plan-note">Planned work, not yet in the product. Illustrations use sample figures.</p>
      <RoadmapStory />
      <Closing next={{ href: '/why', label: 'Why Buildora' }} />
    </>
  );
}
