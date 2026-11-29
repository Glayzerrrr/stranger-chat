import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ometalk.me'),
  title: 'OmeTalk',
  description:
    'Talk one-on-one with random strangers. No profiles, no chat logs, just real conversations.',
  openGraph: {
    title: 'OmeTalk — Talk to Someone Random',
    description:
      '1-on-1 anonymous text chat. No profiles, no M/F spam, just real conversations.',
    url: 'https://www.ometalk.me',
    siteName: 'OmeTalk',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'OmeTalk — 1-on-1 Anonymous Text Chat',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OmeTalk — Talk to Someone Random',
    description:
      '1-on-1 anonymous text chat. No profiles, no M/F spam, just real conversations.',
    images: ['/og-image.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  interactiveWidget: 'resizes-content',
  themeColor: '#0c0c0e',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-[100dvh] bg-canvas font-sans text-[#f4f4f0] antialiased selection:bg-accent selection:text-[#0c0c0e]">
        {children}
      </body>
    </html>
  );
}
