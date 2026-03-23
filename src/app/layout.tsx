import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: '주식회사 패션코리아',
  description: '최고의 의류 전문 기업',
};

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html lang='ko'>
      <body>
        <Header />
        <main className='min-h-screen pt-20'>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
