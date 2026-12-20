import type { Metadata } from 'next';
import { previewShareOrigin } from '@/lib/publicAppMeta';
import { Inter } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/ui/Toast';
import { CookiePreferences } from '@/components/privacy/CookiePreferences';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(previewShareOrigin() ?? 'https://www.bookadink.com'),
  title: 'Book a Dink - Pickleball bookings, waitlists, chat and payments',
  description: 'Find pickleball games, join a waitlist and chat with your club. Manage sessions, members and payments from the court.',
  openGraph: {
    title: 'Book a Dink - Pickleball bookings, waitlists, chat and payments',
    description: 'Book your next game or organise a pickleball session for your club.',
    url: previewShareOrigin() ?? 'https://www.bookadink.com',
    siteName: 'Book a Dink',
    images: [{ url: '/images/app/bookadink-app-icon.png', width: 1024, height: 1024 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Book a Dink',
    description: 'Find local pickleball games, book a spot and stay in touch with your club.',
    images: ['/images/app/bookadink-app-icon.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body className={inter.className}>
        <ToastProvider>{children}</ToastProvider>
        <CookiePreferences />
      </body>
    </html>
  );
}
