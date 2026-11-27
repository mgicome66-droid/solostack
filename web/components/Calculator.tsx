'use client';
import { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { models } from '../config/llm-pricing';
import Affiliates from './Affiliates';

const money = (n: number) =>
  n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  });

type FieldSpec = {
  label: string;
  sliderMax: number;
  inputMax: number;
  step: number;
};

const llmFields: FieldSpec[] = [
  { label: 'Monthly Active Users (MAU)', sliderMax: 50000, inputMax: 1000000, step: 100 },
  { label: 'Requests per user / month', sliderMax: 500, inputMax: 10000, step: 5 },
  { label: 'Avg Input Tokens / request', sliderMax: 10000, inputMax: 1000000, step: 100 },
  { label: 'Avg Output Tokens / request', sliderMax: 4000, inputMax: 1000000, step: 50 },
  { label: 'SaaS Subscription Price ($/mo)', sliderMax: 200, inputMax: 10000, step: 1 },
  { label: 'Paid Conversion Rate (%)', sliderMax: 25, inputMax: 100, step: 0.5 },
];

const mrrFields: FieldSpec[] = [
  { label: 'Monthly Price ($)', sliderMax: 200, inputMax: 10000, step: 1 },
  { label: 'New Monthly Visitors', sliderMax: 100000, inputMax: 10000000, step: 500 },
  { label: 'Visitor-to-Paid Conversion (%)', sliderMax: 15, inputMax: 100, step: 0.1 },
  { label: 'Monthly Churn Rate (%)', sliderMax: 25, inputMax: 100, step: 0.5 },
  { label: 'Target MRR Goal ($)', sliderMax: 50000, inputMax: 10000000, step: 500 },
];

const tooltipStyle = {
  backgroundColor: '#18181b',
  border: '1px solid #27272a',
  borderRadius: '8px',
  color: '#fafafa',
};

export default function Calculator({ llm }: { llm: boolean }) {
  const fields = llm ? llmFields : mrrFields;
  const [v, setV] = useState(
    llm ? [1000, 50, 1200, 400, 19, 5] : [19, 5000, 1.5, 5, 5000]
  );
  const [modelIndex, setModelIndex] = useState(1);

  const costs = models.map((m) => ({
    name: m.name,
    cost: Number(((v[0] * v[1] * (v[2] * m.input + v[3] * m.output)) / 1e6).toFixed(2)),
  }));

  const revenue = (v[0] * v[5] * v[4]) / 100;
  const cost = costs[modelIndex].cost;
  const margin = revenue > 0 ? ((revenue - cost) / revenue) * 100 : 0;

  const [price, visitors, conversion, churn, goal] = v;
  const c = churn / 100;
  const gain = (price * visitors * conversion) / 100;
  let runningMrr = 0;
  const mrrData = Array.from({ length: 12 }, (_, i) => {
    runningMrr = runningMrr * (1 - c) + gain;
    return { month: `M${i + 1}`, mrr: Number(runningMrr.toFixed(2)) };
  });

  let months: string | number = 'Not reachable';
  if (!goal) {
    months = 0;
  } else if (gain > 0) {
    if (!c) {
      months = Math.ceil(goal / gain);
    } else if (c === 1) {
      if (gain >= goal) months = 1;
    } else if (goal < gain / c) {
      months = Math.ceil(Math.log(1 - (goal * c) / gain) / Math.log(1 - c));
    }
  }

  const factor = c ? (1 - Math.pow(1 - c, 12)) / c : 12;

  const kpis = llm
    ? [
        ['Estimated Monthly Revenue', money(revenue)],
        ['Selected Model API Cost', money(cost)],
        ['Gross Margin (%)', revenue ? `${margin.toFixed(1)}%` : 'No revenue'],
        ['Break-even Paid Users', v[4] ? String(Math.ceil(cost / v[4])) : 'No paid plan'],
      ]
    : [
        ['Month 12 MRR', money(runningMrr)],
        ['Customer LTV', c ? money(price / c) : price ? 'Unlimited (0% churn)' : '$0.00'],
        ['Months to Target MRR', String(months)],
        [
          'Monthly Visitors Needed for Goal',
          price && conversion
            ? Math.ceil(goal / ((price * conversion) / 100 * factor)).toLocaleString()
            : 'Not reachable',
        ],
      ];

  const summary = llm
    ? `My AI SaaS API estimate: ${money(cost)}/mo API cost on ${money(revenue)}/mo revenue (${margin.toFixed(1)}% gross margin).`
    : `My Micro-SaaS 12-month projection: ${money(runningMrr)} MRR with ${churn}% monthly churn.`;

  return (
    <>
      <span className="badge">SoloStack / Free Tools</span>
      <h1>{llm ? 'LLM API Cost & Margin Calculator' : 'Micro-SaaS MRR & Churn Simulator'}</h1>
      <p>
        {llm
          ? 'Estimate token burn and protect your gross margins. Representative 2026 model tiers.'
          : 'Simulate how monthly visitors, conversion, and churn compound over 12 months.'}
      </p>

      <section className="grid">
        {fields.map((field, i) => (
          <label className="card" key={field.label}>
            <span>{field.label}</span>
            <input
              type="number"
              min={0}
              max={field.inputMax}
              step={field.step}
              value={v[i]}
              onChange={(e) => {
                const next = Math.min(field.inputMax, Math.max(0, Number(e.target.value) || 0));
                setV(v.map((n, j) => (i === j ? next : n)));
              }}
            />
            <input
              aria-label={`${field.label} slider`}
              type="range"
              min={0}
              max={field.sliderMax}
              step={field.step}
              value={Math.min(v[i], field.sliderMax)}
              onChange={(e) => {
                const next = Number(e.target.value);
                setV(v.map((n, j) => (i === j ? next : n)));
              }}
            />
          </label>
        ))}
      </section>

      {llm && (
        <label style={{ maxWidth: 480, marginBottom: 24 }}>
          <span>Selected Model Tier</span>
          <select value={modelIndex} onChange={(e) => setModelIndex(Number(e.target.value))}>
            {models.map((m, i) => (
              <option value={i} key={m.name}>
                {m.name}: ${m.input} input / ${m.output} output per 1M tokens
              </option>
            ))}
          </select>
        </label>
      )}

      <section className="grid">
        {kpis.map(([label, value], i) => {
          const isLowMargin = llm && i === 2 && revenue > 0 && margin < 60;
          return (
            <article className="card" key={label}>
              <small>{label}</small>
              <strong className={isLowMargin ? 'warning' : ''}>{value}</strong>
              {isLowMargin && (
                <p className="warning" style={{ marginTop: 8, marginBottom: 0 }}>
                  Below 60%: consider a lighter model tier or higher pricing.
                </p>
              )}
            </article>
          );
        })}
      </section>

      <div className="card chart">
        <ResponsiveContainer width="100%" height="100%">
          {llm ? (
            <BarChart layout="vertical" data={costs} margin={{ left: 12, right: 24 }}>
              <CartesianGrid stroke="#27272a" strokeDasharray="3 3" />
              <XAxis type="number" stroke="#a1a1aa" />
              <YAxis type="category" dataKey="name" width={100} stroke="#fafafa" />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="cost" fill="#10b981" radius={[0, 6, 6, 0]} name="Monthly API Cost ($)" />
            </BarChart>
          ) : (
            <LineChart data={mrrData} margin={{ left: 12, right: 24 }}>
              <CartesianGrid stroke="#27272a" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#a1a1aa" />
              <YAxis width={72} stroke="#a1a1aa" />
              <Tooltip contentStyle={tooltipStyle} />
              <Line
                type="monotone"
                dataKey="mrr"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: '#10b981' }}
                name="MRR ($)"
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      <p>
        {llm
          ? 'Assumes all active users incur usage and paid conversions generate revenue. Excludes hosting & payment fees.'
          : 'Assumes new customers join monthly and LTV = Monthly Price / Monthly Churn Rate.'}
      </p>

      <a
        className="button"
        target="_blank"
        rel="noopener noreferrer"
        href={`https://x.com/intent/tweet?text=${encodeURIComponent(summary + ' Try it free on SoloStack:')}`}
      >
        {llm ? 'Share result on X →' : 'Share projection on X →'}
      </a>

      <Affiliates />
    </>
  );
}
