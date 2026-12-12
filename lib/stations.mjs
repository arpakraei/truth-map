// The journey: stations (people) and clues (links between them).
// Source of truth for the text: Project doc claude/truth-map-stations.md

export const START = 'zoroaster';
export const END = 'you';

// strong = direct document · medium = document exists but debated · weak = shared idea or legend
export const CONFIDENCE = {
  strong: { label: 'محکم', hint: 'سند مستقیم' },
  medium: { label: 'متوسط', hint: 'سند هست، ولی محل بحث است' },
  weak: { label: 'ضعیف', hint: 'هم‌خوانی فکری یا افسانه' },
};

export const STATIONS = [
  {
    id: 'zoroaster', name: 'زرتشت', place: 'ایران خاوری (جای دقیق نامعلوم)', era: 'حدود ۱۰۰۰ پیش از میلاد — تاریخ قطعی نیست',
    lat: 36.7, lng: 66.9,
    truth: 'هر لحظه میان راستی و دروغ انتخاب می‌کنی. هیچ‌کس جای تو انتخاب نمی‌کند.',
    word: 'اَشه — راستی',
    practice: 'امروز یک جا را ببین که با خودت راست نبودی. فقط ببین، لازم نیست درستش کنی.',
    next: [{
      to: 'darius', confidence: 'medium', type: 'میراث فکری',
      clue: 'داریوش پادشاهی‌اش را از خواست اهوره‌مزدا می‌داند و آشوب زمانه را «دروغ» می‌نامد — همان دوگانه‌ی گاهان.',
      note: 'این بحث باز است که هخامنشیان به چه معنا زرتشتی بودند.',
      source: { title: 'کتیبه‌ی بیستون (ترجمه‌ی King و Thompson)', url: 'https://en.wikisource.org/wiki/The_Sculptures_and_Inscription_of_Darius_the_Great_on_the_Rock_of_Behist%C3%BBn_in_Persia/Annotated/The_Persian_Text' },
    }],
  },
  {
    id: 'darius', name: 'داریوش بزرگ', place: 'بیستون، کرمانشاه', era: '۵۲۲–۴۸۶ پیش از میلاد',
    lat: 34.39, lng: 47.44,
    truth: 'دروغ فقط یک حرف نادرست نیست؛ نظمی است که وقتی ریشه بدواند، همه‌جا پخش می‌شود.',
    practice: 'یک «دروغ کوچک» عادت‌شده را پیدا کن — مثل «خوبم» وقتی خوب نیستی.',
    next: [{
      to: 'plato', confidence: 'medium', type: 'نقل در متن',
      clue: 'در گفت‌وگوی «آلکیبیادس نخست» آمده که شاهزاده‌ی پارسی در چهارده‌سالگی به آموزگاران شاهی سپرده می‌شود و یکی از آنان آیین مغان زرتشت را به او می‌آموزد.',
      note: 'نسبت این گفت‌وگو به خود افلاطون محل تردید است.',
      source: { title: 'Plato, Alcibiades I (Perseus)', url: 'https://cts.perseids.org/read/greekLit/tlg0059/tlg013/perseus-eng2/121-123' },
    }],
  },
  {
    id: 'plato', name: 'افلاطون', place: 'آتن', era: 'حدود ۴۲۸–۳۴۸ پیش از میلاد',
    lat: 37.98, lng: 23.73,
    truth: 'آنچه می‌بینی سایه است. چیزی روشن‌تر پشت آن هست.',
    practice: 'امروز یک چیز آشنا را طوری نگاه کن که انگار بار اول است.',
    next: [{
      to: 'suhrawardi', confidence: 'strong', type: 'استناد در متن',
      clue: 'سهروردی بارها به افلاطون استناد می‌کند و خود را زنده‌کننده‌ی حکمت ایران باستان می‌داند.',
      source: { title: 'Stanford Encyclopedia of Philosophy — Suhrawardi', url: 'https://plato.stanford.edu/archives/win2009/entries/suhrawardi/' },
    }],
    branches: ['فلوطین و «اثولوجیای ارسطو» — راهی دیگر از یونان به اشراق'],
  },
  {
    id: 'suhrawardi', name: 'شیخ اشراق، سهروردی', place: 'سهرورد زنجان تا حلب', era: '۱۱۵۴–۱۱۹۱ میلادی',
    lat: 36.1, lng: 48.4,
    truth: 'دانستن واقعی دیدن است، نه شنیدن. حقیقت را باید در خودت حاضر بیابی.',
    practice: 'یک دقیقه چشم‌ها را ببند و فقط بدان که «هستی» — بی‌آنکه درباره‌اش فکر کنی.',
    next: [{
      to: 'attar', confidence: 'weak', type: 'هم‌خوانی فکری',
      clue: 'هر دو داستان سفر پرندگان به سوی سیمرغ را نوشته‌اند: سهروردی «صفیر سیمرغ» و عطار «منطق‌الطیر». دیداری میانشان ثبت نشده است.',
      source: { title: 'Safir-i Simurgh و رساله‌های پرندگان', url: 'https://core.ac.uk/download/395351697.pdf' },
    }],
  },
  {
    id: 'attar', name: 'عطار نیشابوری', place: 'نیشابور', era: 'حدود ۱۱۴۵–۱۲۲۱ میلادی',
    lat: 36.21, lng: 58.8,
    truth: 'از هزاران پرنده، سی مرغ به سیمرغ رسیدند و دیدند سیمرغ خودشان‌اند. آنچه می‌جویی بیرون از تو نیست.',
    word: 'سی‌مرغ = سیمرغ',
    practice: 'امشب در آینه یک لحظه بی‌قضاوت به خودت نگاه کن.',
    next: [{
      to: 'rumi', confidence: 'strong', type: 'ستایش در متن',
      clue: 'مولوی در شعرش عطار را «روح» می‌خواند و خود را دنباله‌روی او می‌داند. دیدار کودکیِ مولوی با عطار در نیشابور یک روایت است که همه‌ی پژوهشگران نمی‌پذیرند.',
      source: { title: 'Institute of Ismaili Studies — Farid al-Din Attar', url: 'https://www.iis.ac.uk/farid-al-din-attar' },
    }],
    branches: ['محمدرضا شفیعی کدکنی — مصحح آثار عطار، زنده'],
  },
  {
    id: 'rumi', name: 'مولانا', place: 'بلخ تا قونیه', era: '۱۲۰۷–۱۲۷۳ میلادی',
    lat: 37.87, lng: 32.48,
    truth: 'نی از نیستان جدا شده و برای همین می‌نالد. دلتنگی تو نشانه‌ی ریشه داشتن است، نه ایراد.',
    practice: 'یک دلتنگی را نام ببر و از خودت بپرس: «دلتنگ کجا هستم؟»',
    next: [{
      to: 'hafez', confidence: 'medium', type: 'سنت مشترک',
      clue: 'حافظ شعر سنایی، عطار، مولوی، سعدی و نظامی را از بر داشت و همه بر کارش اثر گذاشتند.',
      source: { title: 'World History Encyclopedia — Hafez', url: 'https://www.worldhistory.org/Hafez_Shiraz/' },
    }],
    branches: ['داستان خواب گنج در مثنوی و «کیمیاگر» کوئلیو — هنوز بررسی نشده'],
  },
  {
    id: 'hafez', name: 'حافظ', place: 'شیراز', era: 'سده‌ی چهاردهم میلادی',
    lat: 29.61, lng: 52.54,
    truth: 'زندگی بزرگ‌تر از برچسب‌هاست. ریا را کنار بگذار و عاشق باش.',
    practice: 'امروز یک کار کوچک را فقط برای خودش انجام بده، نه برای دیده شدن.',
    next: [{
      to: 'emerson', confidence: 'strong', type: 'ترجمه و اثرپذیری',
      clue: 'امرسون حدود ۷۰۰ بیت شعر فارسی — بیشترش از حافظ — را از ترجمه‌های آلمانی به انگلیسی برگرداند و در ۱۸۵۸ مقاله‌ی «شعر فارسی» را نوشت.',
      source: { title: 'Encyclopaedia Iranica — Emerson', url: 'https://www.iranicaonline.org/?p=8869' },
    }],
    branches: ['گوته و «دیوان غربی-شرقی»'],
  },
  {
    id: 'emerson', name: 'رالف والدو امرسون', place: 'کنکورد، آمریکا', era: '۱۸۰۳–۱۸۸۲ میلادی',
    lat: 42.46, lng: -71.35,
    truth: 'به خودت اعتماد کن. صدای درونت از همه‌ی کتاب‌ها قدیمی‌تر است.',
    practice: 'یک تصمیم کوچک امروز را بدون پرسیدن از کسی بگیر.',
    next: [{
      to: 'thoreau', confidence: 'strong', type: 'شاگردی مستقیم',
      clue: 'امرسون استاد و دوست ثورو بود؛ ثورو در خانه‌اش زندگی کرد و کلبه‌ی والدن را روی زمین امرسون ساخت.',
      source: { title: 'Thoreau Society — Life & Legacy', url: 'https://thoreausociety.org/life-legacy/' },
    }],
  },
  {
    id: 'thoreau', name: 'هنری دیوید ثورو', place: 'برکه‌ی والدن', era: '۱۸۱۷–۱۸۶۲ میلادی',
    lat: 42.2, lng: -71.0,
    truth: 'ساده زندگی کن تا ببینی واقعاً به چه نیاز داری.',
    practice: 'یک چیز را که امروز نیازش نداری کنار بگذار.',
    next: [{
      to: 'gandhi', confidence: 'strong', type: 'خواندن و تأیید',
      clue: 'گاندی «نافرمانی مدنی» ثورو را در آفریقای جنوبی خواند و آن را تأیید علمی کار خودش نامید — هرچند تأکید کرد مقاومتش پیش از خواندن ثورو آغاز شده بود.',
      source: { title: 'George Hendrick, New England Quarterly (1956)', url: 'https://english.hku.hk/staff/kjohnson/PDF/ThoreauGandhi1956.pdf' },
    }],
    branches: ['تولستوی ← گاندی'],
  },
  {
    id: 'gandhi', name: 'مهاتما گاندی', place: 'هند و آفریقای جنوبی', era: '۱۸۶۹–۱۹۴۸ میلادی',
    lat: 23.06, lng: 72.58,
    truth: '«سَتیه‌گرَهه» یعنی پایداری در حقیقت. «سَت» یعنی بودن — حقیقت همان است که هست.',
    word: 'سَتیه — حقیقت، بودن',
    practice: 'یک جا که امروز آسان‌تر بود دروغ بگویی، آرام راستش را بگو.',
    next: [{
      to: END, confidence: 'strong', type: 'ادامه‌ی راه',
      clue: 'راستی‌ای که با زرتشت آغاز شد، حالا به امروز رسیده است — به تو.',
      source: { title: 'Satyagraha', url: 'https://en.wikipedia.org/wiki/Satyagraha' },
    }],
  },
];

export const byId = new Map(STATIONS.map((s) => [s.id, s]));

export function edge(from, to) {
  return byId.get(from)?.next.find((n) => n.to === to) || null;
}

// A valid finished journey: starts at START, each step follows a clue, last step leads to END.
export function isCompletePath(path) {
  if (!Array.isArray(path) || path.length < 2 || path[0] !== START) return false;
  for (let i = 0; i < path.length - 1; i++) if (!edge(path[i], path[i + 1])) return false;
  return Boolean(edge(path[path.length - 1], END));
}

// How the saved path changes when the seeker opens a station.
export function step(path, id) {
  if (id === START) return [START];
  const i = path.indexOf(id);
  if (i >= 0) return path.slice(0, i + 1); // went back
  const last = path[path.length - 1];
  if (last && edge(last, id)) return [...path, id];
  return null; // arrived without following a clue
}
