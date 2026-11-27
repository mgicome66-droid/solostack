import { affiliates } from '../config/affiliates';

export default function Affiliates({
  title = 'Tools I Use to Build & Grow Faster',
}: {
  title?: string;
}) {
  return (
    <section>
      <h2>{title}</h2>
      <p>Recommended stack for solo builders. Some links may earn a commission at no extra cost to you.</p>
      <div className="grid">
        {affiliates.map((a) => (
          <article className="card" key={a.title}>
            <span className="badge">{a.badge}</span>
            <h3>{a.title}</h3>
            <p>{a.tagline}</p>
            <a
              href={a.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              style={{ color: '#10b981', fontWeight: 600 }}
            >
              Try Free →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
