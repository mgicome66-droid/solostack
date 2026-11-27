'use client';
import { useState } from 'react';

export default function Subscribe() {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  return (
    <section className="card">
      <h2>Get 1 new free tool + AI workflow every week</h2>
      <p>No fluff. Practical utilities and honest benchmarks for solo builders.</p>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const email = new FormData(form).get('email');
          setBusy(true);
          try {
            const r = await fetch('/api/subscribe', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email }),
            });
            const data = await r.json();
            setMessage(data.message);
            if (r.ok) form.reset();
          } catch {
            setMessage('Unable to subscribe. Please try again.');
          } finally {
            setBusy(false);
          }
        }}
      >
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          aria-label="Email address"
          placeholder="you@yourcompany.com"
          style={{ flex: '1 1 240px' }}
        />
        <button disabled={busy}>{busy ? 'Subscribing...' : 'Join the list'}</button>
      </form>
      {message && <p role="status" style={{ color: '#10b981', marginTop: 12 }}>{message}</p>}
    </section>
  );
}
