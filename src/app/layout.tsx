import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import AccessibilityBar from '@/components/AccessibilityBar';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Perum Denanyar Indah — Portal Resmi Warga & Layanan Lingkungan',
  description:
    'Pusat informasi warga, pengajuan surat pengantar RT/RW, transparansi kas, dan layanan lingkungan Perum Denanyar Indah, Desa Denanyar, Jombang.',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={jakarta.className}>
      <body className="min-h-screen flex flex-col bg-[#F8F9F8] text-slate-900 dark:bg-[#0B0F0E] dark:text-slate-100 antialiased selection:bg-emerald-700 selection:text-white">
        <AppProvider>
          <AccessibilityBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}