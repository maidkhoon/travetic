import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CustomerBottomNav } from '@/components/layout/CustomerBottomNav';

export const metadata: Metadata = {
  title: 'Travetic — AI-Powered Travel Marketplace & Operating System',
  description:
    'Two-sided travel platform connecting travellers with verified Himachal Pradesh operators, and powering travel agencies with CRM, AI planning, and decimal-safe costing.',
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#020617',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="h-full bg-slate-950 text-slate-100 antialiased selection:bg-emerald-500 selection:text-white">
        {children}
        <CustomerBottomNav />
      </body>
    </html>
  );
}
