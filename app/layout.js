import { Outfit, Tajawal } from 'next/font/google';
import './site.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['500', '700'],
  variable: '--font-tajawal',
  display: 'swap',
});

export const metadata = { title: 'Pure n Beyond | Soft. Safe. Trusted.' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${tajawal.variable}`}>
      <body>{children}</body>
    </html>
  );
}
