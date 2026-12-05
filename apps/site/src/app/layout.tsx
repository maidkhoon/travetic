import type { Metadata } from 'next';
import './globals.css';
import { Header, Footer } from '@/components/Shell';

export const metadata: Metadata = {
  metadataBase: new URL('https://travetic.com'),
  title: { default: 'Travetic — AI-powered operating system for travel businesses', template: '%s | Travetic' },
  description:
    'Plan trips with AI, quote in minutes, and run bookings, CRM and payments in one place. Built for independent travel agencies, starting with Himachal Pradesh.',
  openGraph: {
    title: 'Travetic',
    description: 'The AI operating system for travel businesses.',
    url: 'https://travetic.com',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
