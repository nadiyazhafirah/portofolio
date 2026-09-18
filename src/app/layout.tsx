import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nadiya Zhafirah | Portofolio',
  description: 'Portofolio Resmi Nadiya Zhafirah - Lulusan Sistem Informasi',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="antialiased bg-slate-50/50 text-slate-800">{children}</body>
    </html>
  );
}