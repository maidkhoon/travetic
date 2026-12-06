import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Travetic App', template: '%s | Travetic' },
  description: 'CRM, AI trip planner and marketplace for travel businesses.',
  icons: { icon: '/icon.webp' },
  robots: { index: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
