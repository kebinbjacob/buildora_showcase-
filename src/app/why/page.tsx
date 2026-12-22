import type { Metadata } from 'next';
import Closing from '@/components/Closing';
import { PageTitle, Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import StackCards from '@/components/StackCards';
import ToolsToHub from '@/components/ToolsToHub';
import { audiences, problems } from '@/content/site';

export const metadata: Metadata = { title: 'Why Buildora' };

export default function WhyPage() {
  return (
    <>
      <PageTitle
        tag="Why Buildora"
        title="Construction companies don't lose money on site. They lose it between the files."
        lede="A project's numbers are spread across Tally, Excel sheets and WhatsApp groups. Each one is fine alone; together they hide the problem until month-end. These are the five gaps clients describe most."
      />

      <section className="band wrap">
        <StackCards>
          {problems.map((p) => (
            <article key={p.hot} className="pcard">
              <h2>
                {p.pain} <span>{p.hot}</span>
              </h2>
              <div className="pcols">
                <div>
                  <h3>Today</h3>
                  <p>{p.today}</p>
                </div>
                <div>
                  <h3>With Buildora</h3>
                  <p>{p.fix}</p>
                </div>
              </div>
              <div className="chips">
                {p.modules.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </article>
          ))}
        </StackCards>
      </section>

      <section className="band alt-bg">
        <div className="wrap split">
          <Reveal>
            <span className="tag">One system</span>
            <h2>Three tools that never talk, replaced by one that does</h2>
            <p className="lede">
              A purchase order raised in Buildora is already committed against the budget. The bill that follows lands on
              the same cost code. The variance is there the same day, for everyone with the right role to see.
            </p>
          </Reveal>
          <ToolsToHub />
        </div>
      </section>

      <section className="band wrap">
        <Reveal>
          <span className="tag">Who it&apos;s for</span>
          <h2>One system, six desks</h2>
        </Reveal>
        <Stagger className="aud">
          {audiences.map((a) => (
            <StaggerItem key={a.role} className="aud-card">
              <h3>{a.role}</h3>
              <p>{a.gets}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <Closing next={{ href: '/product', label: 'The product' }} />
    </>
  );
}
