import type { Metadata } from 'next';
import './globals.css';
import TanStackQueryProvider from '@/components/TanStackQueryProvider/TanStackQueryProvider';
import Header from '@/components/Header/Header';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-family',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'All for truck travelers',
  description: 'Camping truck`s for rent',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <TanStackQueryProvider>
          <Header />
          {children}
        </TanStackQueryProvider>
      </body>
    </html>
  );
}
