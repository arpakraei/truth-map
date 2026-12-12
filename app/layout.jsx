import 'leaflet/dist/leaflet.css';
import './globals.css';

export const metadata = { title: 'نقشه‌ی حقیقت', description: 'سفری از زرتشت تا امروز — و تا خودت' };

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vazirmatn@33.0.3/Vazirmatn-font-face.css" />
      </head>
      <body>
        {children}
        <a className="help-link" href="/help">اگر حالت خیلی بد است</a>
      </body>
    </html>
  );
}
