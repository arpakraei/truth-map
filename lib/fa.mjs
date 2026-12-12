export const fa = (n) => Number(n).toLocaleString('fa-IR');
export const faDate = (iso) => new Date(iso).toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' });
export const FIELD = {
  truth: 'حقیقتت را دست‌کم در ۲۰ حرف بنویس.',
  'truth-long': 'متن حداکثر ۲۰۰۰ حرف باشد.',
  city: 'نام شهر را بنویس.',
  'name-long': 'نام کوتاه‌تر باشد.',
  location: 'روی نقشه جای شهرت را بزن.',
  path: 'این سفر کامل نیست. نقطه فقط برای کسی روشن می‌شود که راه را از زرتشت تا اینجا آمده باشد.',
};

// Progress lives only in the seeker's browser.
const KEY = 'truthmap-journey';
export function loadJourney() {
  try { return JSON.parse(localStorage.getItem(KEY)) || { path: [], lastAt: null, doneAt: null }; } catch { return { path: [], lastAt: null, doneAt: null }; }
}
export function saveJourney(j) {
  try { localStorage.setItem(KEY, JSON.stringify(j)); } catch {}
}
