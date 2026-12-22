import type { Metadata } from 'next';
import Calculators from '@/components/Calculators';
import Closing from '@/components/Closing';
import { PageTitle, Reveal } from '@/components/Reveal';
import Variance from '@/components/Variance';

export const metadata: Metadata = { title: 'In action' };

export default function InActionPage() {
  return (
    <>
      <PageTitle
        tag="In action"
        title="The maths your QS does by hand, done the same way every time."
        lede="These calculators run the same formulas as the Buildora app. Change any figure and watch every line follow."
      />

      <section className="band light">
        <div className="wrap">
          <Reveal>
            <span className="tag">Try it</span>
            <h2>Certificates, invoices and BOQ lines</h2>
          </Reveal>
          <Calculators />
        </div>
      </section>

      <section className="band wrap split">
        <Reveal>
          <span className="tag">Cost vs budget</span>
          <h2>See the overrun on the day it starts</h2>
          <p className="lede">
            Every purchase order is committed against a cost code, and every bill is booked to it. Variance is budget minus
            actual, per code, so a steel overrun shows long before the month closes.
          </p>
        </Reveal>
        <Variance />
      </section>

      <Closing next={{ href: '/roadmap', label: 'Roadmap' }} />
    </>
  );
}
