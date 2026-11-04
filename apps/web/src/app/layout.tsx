import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Travetic — AI-Powered Travel Business Operating System',
  description:
    'The all-in-one multi-tenant operating system for independent travel agencies, tour operators, and DMCs in Himachal Pradesh and beyond.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
