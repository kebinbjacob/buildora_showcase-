import Link from 'next/link';
import Closing from '@/components/Closing';
import Hero from '@/components/Hero';
import IpcExample from '@/components/IpcExample';
import Modules from '@/components/Modules';
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import Stack, { StackPage } from '@/components/Stack';
import { departments, problems, roadmap } from '@/content/site';

export default function Home() {
  return (
    <Stack>
      <Hero />

      <StackPage id="why">
        <div className="band wrap">
          <Reveal>
            <span className="tag">Why Buildora</span>
            <h2>Where construction projects quietly lose money</h2>
            <p className="lede">
              Most contractors run on Tally, Excel and WhatsApp groups. Each works alone; together they hide the
              problems until month-end.
            </p>
          </Reveal>
          <Stagger className="problems">
            {problems.map((p) => (
              <StaggerItem key={p.hot} className="problem">
                <h3>
                  {p.pain} <span>{p.hot}</span>
                </h3>
                <p>{p.fix}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Link className="more" href="/why">
            Who it’s for and what changes →
          </Link>
        </div>
      </StackPage>

      <div data-stack="off">
        <Modules more />
      </div>

      <StackPage id="ipc" tone="light">
        <div className="band wrap ipc">
          <Reveal>
            <span className="tag">In action</span>
            <h2>A subcontractor&apos;s bill, worked out for you</h2>
            <p className="lede">
              The interim payment certificate holds back retention, adds GST on the net amount and shows the payable
              figure in Indian number format.
            </p>
            <Link className="more" href="/in-action">
              Try the calculators →
            </Link>
          </Reveal>
          <IpcExample />
        </div>
      </StackPage>

      <StackPage tone="light" className="paper2">
        <div className="band wrap">
          <Reveal>
            <span className="tag">Every module, mapped</span>
            <h2>26 modules across six departments</h2>
          </Reveal>
          <Stagger className="map">
            {departments.map((d) => (
              <StaggerItem key={d.name} className="dept">
                <header>
                  <h3>{d.name}</h3>
                  <b>{d.items.length}</b>
                </header>
                <ul>
                  {d.items.map((i) => (
                    <li key={i.name}>{i.name}</li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
          <Link className="more" href="/product">
            What each module does →
          </Link>
        </div>
      </StackPage>

      <StackPage id="roadmap" tone="alt">
        <div className="band wrap">
          <Reveal>
            <span className="tag">Roadmap</span>
            <h2>Next: the ERP that runs from the site</h2>
            <p className="lede">Six problems clients raise every week, and how Buildora will answer each one.</p>
          </Reveal>
          <Stagger className="road">
            {roadmap.map((r) => (
              <StaggerItem key={r.title} className="step">
                <h3>{r.title}</h3>
                <p className="pain">{r.pain}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Link className="more" href="/roadmap">
            Scroll through the story →
          </Link>
        </div>
      </StackPage>

      <StackPage>
        <Closing next={{ href: '/why', label: 'Why Buildora' }} />
      </StackPage>
    </Stack>
  );
}
