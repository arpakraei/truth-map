'use client';
import { useEffect, useRef } from 'react';
import { STATIONS, byId, START, END } from '../lib/stations.mjs';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Line style tells how strong the clue is: solid = document, dashed = debated, dotted = shared idea or legend.
const LINE = {
  strong: { weight: 1.6, dashArray: null, opacity: 0.55 },
  medium: { weight: 1.3, dashArray: '6 6', opacity: 0.45 },
  weak: { weight: 1.2, dashArray: '1 6', opacity: 0.5 },
};

/**
 * mode "journey": stations, clue lines, seekers' dots; the walked path glows.
 * mode "pick": click to choose a city; onPick({lat,lng}).
 */
export default function WorldMap({ mode = 'journey', path = [], current, seekers = [], picked, onPick, onStation, view, fit, className = 'full' }) {
  const box = useRef(null);
  const st = useRef({});
  const latest = useRef({});
  latest.current = { path, current, seekers, picked, onStation, onPick };

  useEffect(() => {
    let cancelled = false;
    import('leaflet').then(({ default: L }) => {
      if (cancelled || st.current.map) return;
      const map = L.map(box.current, { worldCopyJump: true, minZoom: 2, zoomControl: false, attributionControl: true })
        .setView(view?.center || [33, 20], view?.zoom || 2);
      // OpenStreetMap tiles need no key; a CSS filter (globals.css) turns them dark.
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 12, className: 'dark-tiles',
      }).addTo(map);
      st.current = { L, map, layer: L.layerGroup().addTo(map) };
      if (mode === 'journey' && className === 'full') L.control.zoom({ position: 'topright' }).addTo(map);
      if (fit) map.fitBounds(STATIONS.map((x) => [x.lat, x.lng]), typeof fit === 'function' ? fit() : fit);
      // Names only when zoomed in enough to read them (the current station is always named).
      const labels = () => box.current?.classList.toggle('hide-labels', map.getZoom() < 4);
      map.on('zoomend', labels); labels();
      if (mode === 'pick') map.on('click', (e) => latest.current.onPick?.({ lat: e.latlng.lat, lng: L.Util.wrapNum(e.latlng.lng, [-180, 180], true) }));
      draw();
    });
    return () => { cancelled = true; st.current.map?.remove(); st.current = {}; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function draw() {
    const { L, layer } = st.current;
    if (!L) return;
    const { path, current, seekers, picked, onStation } = latest.current;
    layer.clearLayers();

    if (mode === 'journey') {
      const walked = new Set(path.slice(1).map((id, i) => `${path[i]}>${id}`));
      let i = 0;
      for (const s of STATIONS) {
        for (const n of s.next) {
          if (n.to === END) continue;
          const t = byId.get(n.to);
          const on = walked.has(`${s.id}>${t.id}`);
          L.polyline([[s.lat, s.lng], [t.lat, t.lng]], { color: on ? '#ffd98a' : '#f2c46d', ...LINE[n.confidence], ...(on ? { opacity: 0.95, weight: 2.4 } : {}) }).addTo(layer);
          // A particle of light travelling along the clue, from this person to the next.
          const flow = L.polyline([[s.lat, s.lng], [t.lat, t.lng]], { color: '#fff3c4', weight: 5.5, opacity: 1, lineCap: 'round', className: 'flow', interactive: false }).addTo(layer);
          const el = flow.getElement();
          if (el) {
            el.setAttribute('pathLength', '100'); // dash sizes become % of the line, whatever its length
            el.style.animationDelay = `${-((i++ * 0.73) % 1) * 4}s`;
          }
        }
      }
      for (const t of seekers) {
        L.circleMarker([t.lat, t.lng], { radius: 4, color: '#cfe3ff', weight: 1, fillColor: '#eef5ff', fillOpacity: 0.9, className: 'seeker' })
          .bindPopup(`<h3>${esc(t.name || 'جوینده‌ای بی‌نام')}</h3><div class="where">${esc(t.city)}</div><div>${esc(t.truth).replace(/\n/g, '<br>')}</div>`)
          .addTo(layer);
      }
      const visited = new Set(path);
      for (const s of STATIONS) {
        const isCur = s.id === current;
        if (s.id === START) {
          // The starting point: a fire-coloured, gently pulsing mark, always labelled.
          const icon = L.divIcon({ className: 'start-marker', html: '<span class="pulse"></span><span class="core"></span>', iconSize: [28, 28], iconAnchor: [14, 14] });
          const m = L.marker([s.lat, s.lng], { icon, zIndexOffset: 1000, keyboard: false }).addTo(layer);
          m.bindTooltip(`آغاز · ${s.name}`, { permanent: true, direction: 'top', offset: [0, -14], className: 'station-label start' });
          if (onStation) m.on('click', () => latest.current.onStation(s.id));
          continue;
        }
        const m = L.circleMarker([s.lat, s.lng], {
          radius: isCur ? 9 : 6.5, color: '#f2c46d', weight: isCur ? 2 : 1,
          fillColor: visited.has(s.id) || isCur ? '#ffe4a8' : '#6b5a33', fillOpacity: 0.95, className: 'dot',
        }).addTo(layer);
        m.bindTooltip(s.name, { permanent: true, direction: 'top', offset: [0, -8], className: isCur ? 'station-label current' : 'station-label' });
        if (onStation) m.on('click', () => latest.current.onStation(s.id));
      }
    }
    if (picked) L.circleMarker([picked.lat, picked.lng], { radius: 8, color: '#cfe3ff', weight: 2, fillColor: '#eef5ff', fillOpacity: 0.9, className: 'seeker' }).addTo(layer);
  }

  useEffect(draw, [path, current, seekers, picked]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div ref={box} className={className} />;
}
