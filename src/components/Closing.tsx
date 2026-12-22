import Link from 'next/link';
import { Reveal } from './Reveal';

/** Call to action at the foot of every page; "Book a demo" in the navbar jumps here. */
export default function Closing({ next }: { next?: { href: string; label: string } }) {
  return (
    <section id="contact" className="band cta-band">
      <div className="wrap">
        <Reveal>
          <h2>
            Run the site.
            <br />
            Not the spreadsheets.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="lede">See Buildora on one of your own projects: your BOQ, your cost codes, your rates.</p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="cta-row">
            <a className="btn" href="https://wa.me/971588355652" target="_blank" rel="noopener noreferrer">
              Message us for a demo
            </a>
            {next && (
              <Link className="btn ghost" href={next.href}>
                Next: {next.label} →
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
