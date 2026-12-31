import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Effects from '@/components/Effects';
import Backdrop from '@/components/Backdrop';
import Analytics from '@/components/Analytics';
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/lib/site';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: '%s | Keenan Carroll' },
  description: SITE_DESCRIPTION,
  keywords: [
    'AI contractor',
    'contract AI engineer',
    'freelance AI engineer',
    'fractional AI lead',
    'AI consultant',
    'AI consulting for small business',
    'AI automation',
    'AI agents',
    'AI engineer Raleigh',
    'AI consultant Raleigh',
    'AI automation Raleigh NC',
    'AI for small business Raleigh',
    'business process automation',
    'AI training for teams',
  ],
  authors: [{ name: 'Keenan Carroll', url: SITE_URL }],
  alternates: { canonical: '/' },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: 'Keenan Carroll',
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      data-theme="light"
      suppressHydrationWarning
    >
      <body>
        <Effects />
        <Backdrop />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
