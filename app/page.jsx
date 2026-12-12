'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import WorldMap from '../components/WorldMap';
import { byId, START } from '../lib/stations.mjs';
import { fa, loadJourney } from '../lib/fa.mjs';

export default function Home() {
  const router = useRouter();
  const [seekers, setSeekers] = useState([]);
  const [journey, setJourney] = useState({ path: [] });
  useEffect(() => {
    setJourney(loadJourney());
    fetch('/api/map').then((r) => r.json()).then((d) => setSeekers(d.truths || []));
  }, []);
  const last = journey.path[journey.path.length - 1];
  const away = journey.lastAt && Date.now() - new Date(journey.lastAt).getTime() > 2 * 864e5;

  return (
    <>
      <WorldMap fit={() => (window.innerWidth < 640 ? { paddingTopLeft: [20, 60], paddingBottomRight: [20, 330] } : { paddingTopLeft: [380, 40], paddingBottomRight: [60, 40] })} path={journey.path} seekers={seekers} onStation={(id) => router.push(`/journey/${id}`)} />
      <div className="overlay">
        <h1>نقشه‌ی حقیقت</h1>
        <p>سفری از زرتشت تا امروز. در هر ایستگاه یک حقیقت کوتاه و نشانه‌ای به ایستگاه بعد. هر نشانه منبع دارد.</p>
        <p>ایستگاه آخر خودِ توست.</p>
        <div className="row">
          {journey.doneAt ? (
            <button onClick={() => router.push('/journey/' + START)}>دوباره از آغاز</button>
          ) : last ? (
            <button onClick={() => router.push('/journey/' + last)}>{away ? 'خوش برگشتی — ادامه از ' : 'ادامه از '}{byId.get(last)?.name}</button>
          ) : (
            <button onClick={() => router.push('/journey/' + START)}>سفر را آغاز کن</button>
          )}
        </div>
        <div className="legend">
          <div><span></span>سند مستقیم &nbsp; <span className="m"></span>محل بحث &nbsp; <span className="w"></span>هم‌خوانی یا افسانه</div>
          <div><b className="start-dot"></b>نقطه‌ی آغاز: زرتشت</div>
          <div><i></i>{seekers.length ? `${fa(seekers.length)} جوینده راه را رفته‌اند` : 'هنوز کسی راه را تا پایان نرفته'}</div>
        </div>
      </div>
    </>
  );
}
