import type { Metadata, Viewport } from 'next';
import { Cairo, Amiri } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import Footer from '@/components/Footer';
import SplashLoader from '@/components/SplashLoader';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cairo',
  display: 'swap',
});

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'صدقة جارية — نجيب محمد الغزالي',
  description: 'صدقة جارية عن روح نجيب محمد الغزالي رحمه الله، تحتوي على القرآن الكريم والأذكار والسبحة الإلكترونية والأدعية.',
  keywords: ['نجيب محمد الغزالي', 'صدقة جارية', 'قرآن كريم', 'أذكار', 'سبحة إلكترونية', 'أدعية للميت'],
  authors: [{ name: 'عائلة المرحوم نجيب محمد الغزالي' }],
  openGraph: {
    title: 'صدقة جارية عن روح نجيب محمد الغزالي 🤍',
    description: 'نسألكم الدعاء له بالرحمة والمغفرة. موقع مخصص لقراءة القرآن والذكر والدعاء.',
    type: 'website',
    locale: 'ar_EG',
    siteName: 'صدقة جارية — نجيب محمد الغزالي',
  },
  twitter: {
    card: 'summary',
    title: 'صدقة جارية عن روح نجيب محمد الغزالي 🤍',
    description: 'نسألكم الدعاء له بالرحمة والمغفرة.',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  themeColor: '#0B1714',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${amiri.variable}`}>
      <body className="bg-[#0B1714] text-[#F4F1E8] font-body antialiased min-h-screen flex flex-col selection:bg-[#C8A96B]/30 selection:text-[#F4F1E8]">
        <SplashLoader />
        <div className="relative min-h-screen flex flex-col bg-gradient-to-b from-[#0B1714] via-[#0D1B18] to-[#0B1714] overflow-x-hidden">
          <div className="islamic-pattern" />
          <Navbar />
          <main className="relative z-10 flex-1 pb-24 md:pb-12 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-4">
            {children}
          </main>
          <Footer />
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
