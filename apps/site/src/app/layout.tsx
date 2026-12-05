import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://travetic.com'),
  title: 'Travetic — AI-powered operating system for travel businesses',
  description:
    'Plan trips with AI, quote in minutes, and run bookings, CRM and payments in one place. Built for independent travel agencies, starting with Himachal Pradesh.',
  icons: { icon: '/icon.webp' },
  openGraph: { images: ['/logo.webp'], title: 'Travetic', description: 'The AI operating system for travel businesses.', url: 'https://travetic.com', type: 'website' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
