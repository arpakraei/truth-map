'use client';
import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import WorldMap from '../../../components/WorldMap';
import YouStation from '../../../components/YouStation';
import { byId, START, END, CONFIDENCE, step } from '../../../lib/stations.mjs';
import { fa, loadJourney, saveJourney } from '../../../lib/fa.mjs';

export default function Station({ params }) {
  const { id } = use(params);
  if (id === END) return <YouStation />;
  return <StationView id={id} />;
}

function StationView({ id }) {
  const router = useRouter();
  const s = byId.get(id);
  const [path, setPath] = useState(null);
  const [offPath, setOffPath] = useState(false);
  const [welcome, setWelcome] = useState(false);

  useEffect(() => {
    if (!s) return;
    const j = loadJourney();
    setWelcome(Boolean(j.lastAt && Date.now() - new Date(j.lastAt).getTime() > 2 * 864e5));
    const np = step(j.path, id);
    if (np) { saveJourney({ ...j, path: np, lastAt: new Date().toISOString(), doneAt: id === START ? null : j.doneAt }); setPath(np); }
    else { setOffPath(true); setPath(j.path); }
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!s) return <main className="page"><h1>این ایستگاه پیدا نشد</h1><a href="/">بازگشت به نقشه</a></main>;
  if (!path) return <main className="page" />;

  const idx = path.indexOf(id);
  const prev = idx > 0 ? byId.get(path[idx - 1]) : null;

  return (
    <main className="page">
      <div className="top"><a href="/">← نقشه</a><span className="dim">{idx >= 0 ? `ایستگاه ${fa(idx + 1)}` : ''}</span></div>

      {welcome && <div className="note">خوش برگشتی. از همین‌جا ادامه بده — عجله‌ای نیست.</div>}
      {offPath && (
        <div className="note">به این ایستگاه بی‌آنکه نشانه‌ای را دنبال کنی رسیدی. می‌توانی بخوانی؛ ولی سفرت از <a href={`/journey/${START}`}>زرتشت</a> شروع می‌شود.</div>
      )}

      <WorldMap key={id} path={path} current={id} view={{ center: [s.lat, s.lng], zoom: 3 }} className="station-map" />

      <h1 style={{ marginTop: 20 }}>{s.name}</h1>
      <div className="meta">{s.place} · {s.era}</div>
      {s.word && <div className="word">{s.word}</div>}
      <p className="truth">{s.truth}</p>

      <details className="practice">
        <summary>یک دعوت کوچک برای امروز (اختیاری)</summary>
        <p>{s.practice}</p>
      </details>

      <h2 style={{ fontSize: 16, color: 'var(--dim)', marginTop: 30, fontWeight: 400 }}>نشانه‌ها</h2>
      {s.next.map((n) => {
        const t = n.to === END ? null : byId.get(n.to);
        return (
          <div className="sign" key={n.to}>
            <div className="to">به سوی {t ? t.name : 'خودت'}</div>
            <p>{n.clue}</p>
            {n.note && <p className="dim" style={{ margin: 0 }}>{n.note}</p>}
            <div className="badges" style={{ marginTop: 8 }}>
              <span className="badge">{n.type}</span>
              <span className={`badge ${n.confidence}`} title={CONFIDENCE[n.confidence].hint}>اطمینان: {CONFIDENCE[n.confidence].label} — {CONFIDENCE[n.confidence].hint}</span>
            </div>
            <div className="src" style={{ marginTop: 8 }}>منبع: <a href={n.source.url} target="_blank" rel="noreferrer">{n.source.title}</a></div>
            <div className="row"><button onClick={() => router.push(`/journey/${n.to}`)}>دنبال این نشانه برو</button></div>
          </div>
        );
      })}

      {s.branches && (
        <div className="branches">شاخه‌هایی که هنوز باز نشده‌اند: {s.branches.join(' · ')}</div>
      )}

      <div className="row" style={{ marginTop: 30 }}>
        {prev && <a href={`/journey/${prev.id}`}>→ بازگشت به {prev.name}</a>}
      </div>
    </main>
  );
}
