import './site.css';

export const metadata = { title: 'Brand sites' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
