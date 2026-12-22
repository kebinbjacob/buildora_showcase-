import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Google_Sans } from 'next/font/google';
import Nav from '@/components/Nav';
import Particles from '@/components/Particles';
import SmoothScroll from '@/components/SmoothScroll';
import { navPages } from '@/content/site';
import './globals.css';

// Same typeface as the Buildora app's sign-in page.
const googleSans = Google_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Buildora by Appmatix Solutions: construction ERP', template: '%s · Buildora' },
  description:
    'Buildora runs a construction company in one system: BOQ and budgets, cost control, subcontracts, client billing, purchase, people and payroll. Built for Indian contractors, in ₹ with GST.',
};

export const viewport: Viewport = {
  themeColor: '#121317',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={googleSans.className}>
      <body>
        <SmoothScroll />
        <Particles />
        <Nav />
        <main>{children}</main>
        <footer className="foot">
          <div className="wrap foot-grid">
            <div>
              <Link className="logo" href="/">
                <b><img src="/logo-mark.png" alt="" width={22} height={30} /></b>Buildora
              </Link>
              <p>Construction ERP for Indian contractors. Plan · Manage · Deliver.</p>
              <p>
                Buildora by{' '}
                <a href="https://appmatixsolutions.com" target="_blank" rel="noopener noreferrer">
                  Appmatix Solutions
                </a>
              </p>
            </div>
            <nav aria-label="Footer">
              {[{ href: '/', label: 'Home' }, ...navPages].map((p) => (
                <Link key={p.href} href={p.href}>
                  {p.label}
                </Link>
              ))}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
