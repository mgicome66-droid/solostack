import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Affiliates from '../components/Affiliates';
import Subscribe from '../components/Subscribe';

const tools = [
  {
    slug: 'llm-cost',
    title: 'LLM API Cost & Margin Calculator',
    desc: 'Compare monthly token burn across top AI model tiers and protect your SaaS gross margin before scaling.',
  },
  {
    slug: 'mrr-simulator',
    title: 'Micro-SaaS MRR & Churn Simulator',
    desc: 'Model 12-month compounding revenue, customer LTV, and exact monthly traffic needed to hit your MRR target.',
  },
];

export default function Home() {
  return (
    <>
      <span className="badge">Less guesswork. More shipping.</span>
      <h1>Free Micro-Tools for Solo Builders.</h1>
      <p>
        Know your AI margins. Model your recurring revenue. Ship faster with clarity.
        <br />
        100% free. Zero login required.
      </p>

      <section className="grid">
        {tools.map((tool) => (
          <Link className="card" href={`/tools/${tool.slug}`} key={tool.slug}>
            <ArrowUpRight color="#10b981" size={22} />
            <h2>{tool.title}</h2>
            <p>{tool.desc}</p>
            <span style={{ color: '#10b981', fontWeight: 600 }}>Launch tool →</span>
          </Link>
        ))}
      </section>

      <Affiliates title="Recommended Stack" />
      <Subscribe />
    </>
  );
}
