import type { Metadata } from 'next';
import Link from 'next/link';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SoloStack — Free Micro-Tools for Solo Builders',
  description: 'Free, zero-login AI cost calculators and Micro-SaaS MRR simulators for solo builders and indie hackers.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/">⚡ SoloStack</Link>
          <nav>
            <Link href="/tools/llm-cost">LLM Cost Calculator</Link>
            <Link href="/tools/mrr-simulator">MRR Simulator</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          Built for solo builders &amp; indie hackers. Estimates are planning utilities, not vendor guarantees.
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
