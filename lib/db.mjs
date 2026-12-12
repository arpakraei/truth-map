// All SQL lives here. To move to Supabase/Postgres later, rewrite this one file.
import { mkdirSync } from 'node:fs';
import path from 'node:path';


const SCHEMA = `
CREATE TABLE IF NOT EXISTS truths (
  id          INTEGER PRIMARY KEY,
  name        TEXT,                 -- optional
  city        TEXT NOT NULL,
  lat         REAL NOT NULL,        -- rounded to city level
  lng         REAL NOT NULL,
  truth       TEXT NOT NULL,
  path        TEXT NOT NULL,        -- JSON array of station ids walked
  hidden      INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL
);`;

function open() {
  // Loaded lazily (and via getBuiltinModule so the bundler leaves it alone). Needs Node 22.13+.
  const sqlite = process.getBuiltinModule?.('node:sqlite');
  if (!sqlite) throw new Error('node:sqlite is not available: use Node 22.13 or newer');
  const { DatabaseSync } = sqlite;
  const file = process.env.DB_FILE || path.join(process.cwd(), 'data', 'truthmap.db');
  if (file !== ':memory:') mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(SCHEMA);
  return db;
}

const g = globalThis;
const db = () => (g.__truthmapDb ||= open());

const parse = (r) => ({ ...r, path: JSON.parse(r.path), hidden: Boolean(r.hidden) });

export function publicTruths() {
  return db().prepare('SELECT id, name, city, lat, lng, truth, path, created_at FROM truths WHERE hidden = 0 ORDER BY id').all()
    .map((r) => ({ ...r, path: JSON.parse(r.path) }));
}

export function addTruth(v) {
  const r = db().prepare('INSERT INTO truths (name, city, lat, lng, truth, path, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .run(v.name, v.city, v.lat, v.lng, v.truth, JSON.stringify(v.path), new Date().toISOString());
  return Number(r.lastInsertRowid);
}

export function allTruths() {
  return db().prepare('SELECT * FROM truths ORDER BY id DESC').all().map(parse);
}

export function setHidden(id, hidden) {
  return db().prepare('UPDATE truths SET hidden = ? WHERE id = ?').run(hidden ? 1 : 0, Number(id)).changes > 0;
}
