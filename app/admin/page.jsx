'use client';
import { useEffect, useState } from 'react';
import { faDate } from '../../lib/fa.mjs';

// Moderation: hide a dot that is spam or harmful. Nothing is deleted.
export default function Admin() {
  const [pw, setPw] = useState('');
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');

  async function load(p = pw) {
    const r = await fetch('/api/admin', { headers: { 'x-admin-password': p } });
    if (!r.ok) return setError('رمز درست نیست.');
    try { sessionStorage.setItem('tm-admin', p); } catch {}
    setError(''); setRows((await r.json()).truths);
  }
  useEffect(() => { let p = ''; try { p = sessionStorage.getItem('tm-admin') || ''; } catch {} if (p) { setPw(p); load(p); } }, []); // eslint-disable-line

  async function toggle(t) {
    await fetch(`/api/admin/${t.id}`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-admin-password': pw }, body: JSON.stringify({ hidden: !t.hidden }) });
    load();
  }

  if (!rows) return (
    <main className="page"><h1>نگهبان نقشه</h1>
      <div className="card"><label>رمز</label><input type="password" value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && load()} />
        <div className="row"><button onClick={() => load()}>ورود</button></div>{error && <div className="err">{error}</div>}</div>
    </main>
  );

  return (
    <main className="page">
      <h1>نگهبان نقشه</h1>
      <p className="dim">نقطه‌ای که اسپم یا آزارنده است را پنهان کن. چیزی پاک نمی‌شود.</p>
      {rows.length === 0 && <p className="dim">هنوز کسی ننوشته.</p>}
      {rows.map((t) => (
        <div className="card" key={t.id} style={{ opacity: t.hidden ? 0.5 : 1 }}>
          <div className="meta">{t.name || 'بی‌نام'} · {t.city} · {faDate(t.created_at)}</div>
          <p style={{ lineHeight: 2, whiteSpace: 'pre-wrap' }}>{t.truth}</p>
          <button className="ghost" onClick={() => toggle(t)}>{t.hidden ? 'نمایش دوباره' : 'پنهان کن'}</button>
        </div>
      ))}
    </main>
  );
}
