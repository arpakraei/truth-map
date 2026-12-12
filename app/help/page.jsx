export default function Help() {
  return (
    <main className="page">
      <div className="top"><a href="/">← نقشه</a></div>
      <h1>اگر حالت خیلی بد است</h1>
      <p className="truth">این نقشه برای جست‌وجوی معناست، ولی جای یک آدم واقعی را نمی‌گیرد.</p>
      <div className="card" style={{ lineHeight: 2.1 }}>
        <p style={{ marginTop: 0 }}>اگر در خطر فوری هستی، همین حالا با شماره‌ی اورژانس کشورت تماس بگیر (در اروپا ۱۱۲).</p>
        <p>اگر فقط حالت خیلی بد است، با کسی که به او اعتماد داری حرف بزن — یک دوست، یکی از خانواده، یک پزشک.</p>
        <p style={{ marginBottom: 0 }}>فهرست خط‌های کمک رایگان و محرمانه‌ی هر کشور: <a href="https://findahelpline.com" target="_blank" rel="noreferrer">findahelpline.com</a></p>
      </div>
      <p className="dim">سفر منتظرت می‌ماند. هر وقت آماده بودی برگرد.</p>
    </main>
  );
}
