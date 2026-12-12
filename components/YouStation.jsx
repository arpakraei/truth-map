'use client';
import { useEffect, useState } from 'react';
import WorldMap from './WorldMap';
import { isCompletePath, START } from '../lib/stations.mjs';
import { FIELD, loadJourney, saveJourney } from '../lib/fa.mjs';

export default function YouStation() {
  const [j, setJ] = useState(null);
  const [form, setForm] = useState({ truth: '', name: '', city: '' });
  const [picked, setPicked] = useState(null);
  const [fields, setFields] = useState([]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => setJ(loadJourney()), []);
  if (!j) return <main className="page" />;

  const complete = isCompletePath(j.path);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit() {
    setBusy(true); setFields([]);
    const r = await fetch('/api/truths', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...form, lat: picked?.lat, lng: picked?.lng, path: j.path }) });
    const d = await r.json();
    setBusy(false);
    if (!r.ok) return setFields(d.fields || ['server']);
    saveJourney({ ...j, doneAt: new Date().toISOString() });
    setDone(true);
  }

  if (done) return (
    <main className="page">
      <h1>نقطه‌ات روشن شد</h1>
      <p className="truth">از زرتشت تا تو. حالا حقیقت تو هم روی نقشه است.</p>
      <a href="/">دیدن نقشه</a>
    </main>
  );

  if (!complete) return (
    <main className="page">
      <div className="top"><a href="/">← نقشه</a></div>
      <h1>ایستگاه آخر: تو</h1>
      <p className="dim">این ایستگاه برای کسی است که راه را نشانه‌به‌نشانه آمده باشد. سفرت را از <a href={`/journey/${START}`}>زرتشت</a> آغاز کن — یا از همان‌جا که مانده بودی ادامه بده.</p>
    </main>
  );

  return (
    <main className="page">
      <div className="top"><a href="/">← نقشه</a></div>
      <h1>ایستگاه آخر: تو</h1>
      <p className="truth">سی مرغ به سیمرغ رسیدند و دیدند سیمرغ خودشان‌اند. سانتیاگو هم گنج را همان‌جا یافت که سفرش را از آن آغاز کرده بود.</p>
      <p className="dim">اگر الان نمی‌خواهی بنویسی، اشکالی ندارد. هر وقت خواستی برگرد؛ جایت محفوظ است.</p>

      <div className="card">
        <label>حقیقتی که تو به آن رسیدی چیست؟</label>
        <textarea value={form.truth} onChange={set('truth')} placeholder="به زبان خودت…" />
        {fields.includes('truth') && <div className="err">{FIELD.truth}</div>}
        {fields.includes('truth-long') && <div className="err">{FIELD['truth-long']}</div>}

        <label>نام (اختیاری)</label>
        <input value={form.name} onChange={set('name')} placeholder="می‌توانی خالی بگذاری" />

        <label>شهر</label>
        <input value={form.city} onChange={set('city')} />
        {fields.includes('city') && <div className="err">{FIELD.city}</div>}

        <label>روی نقشه جای شهرت را بزن. فقط محدوده‌ی شهر ذخیره می‌شود.</label>
        <WorldMap mode="pick" picked={picked} onPick={setPicked} className="mini-map" />
        {fields.includes('location') && <div className="err">{FIELD.location}</div>}
        {fields.includes('path') && <div className="err">{FIELD.path}</div>}
        {fields.includes('server') && <div className="err">خطایی پیش آمد. دوباره امتحان کن.</div>}

        <div className="row"><button onClick={submit} disabled={busy}>نقطه‌ام را روشن کن</button></div>
      </div>
    </main>
  );
}
