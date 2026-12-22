import type { Metadata } from 'next';
import Chain from '@/components/Chain';
import Closing from '@/components/Closing';
import Departments from '@/components/Departments';
import Modules from '@/components/Modules';
import { PageTitle, Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import { everywhere } from '@/content/site';

export const metadata: Metadata = { title: 'Product' };

export default function ProductPage() {
  return (
    <>
      <PageTitle
        tag="The product"
        title="26 modules. One database. Every number in its place."
        lede="Buildora covers the whole company: the commercial side of each project, the site, the supply chain, your people and the company's own admin. Here is how it fits together."
      />

      <Chain />

      <Modules />

      <section className="band wrap">
        <Reveal>
          <span className="tag">Every module</span>
          <h2>Six departments, exactly as the app groups them</h2>
        </Reveal>
        <Departments />
      </section>

      <section className="band alt-bg">
        <div className="wrap">
          <Reveal>
            <span className="tag">Across every module</span>
            <h2>The parts you use everywhere</h2>
          </Reveal>
          <Stagger className="every">
            {everywhere.map((e) => (
              <StaggerItem key={e.name} className="every-card">
                <h3>{e.name}</h3>
                <p>{e.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Closing next={{ href: '/in-action', label: 'See it in action' }} />
    </>
  );
}
