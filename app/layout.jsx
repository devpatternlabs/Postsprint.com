import './globals.css';

export const metadata = {
  title: 'PostSprint — AI Social Media Optimization & 30-Day Script Calendar Studio',
  description: 'Audit your website brand voice, optimize social profiles, and generate 30 days of high-converting video script hooks and content ideas. Directly connected to Meta, YouTube, Threads, and WhatsApp.',
  keywords: 'social media optimization, SMO tool, content calendar, video script ideas, brand audit, Instagram scheduler, YouTube shorts planner, Threads API, PostSprint',
  metadataBase: new URL('https://postsprint.devpatternlabs.com'),
  alternates: {
    canonical: 'https://postsprint.devpatternlabs.com',
  },
  openGraph: {
    title: 'PostSprint — AI Social Media Optimization & 30-Day Script Calendar Studio',
    description: 'Audit your brand and generate a 30-day video script calendar in 60 seconds with zero platform fees.',
    url: 'https://postsprint.devpatternlabs.com',
    siteName: 'PostSprint',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'PostSprint Social Media Studio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PostSprint — AI Social Media Optimization & Script Calendar',
    description: 'Direct Meta, Threads, YouTube & WhatsApp publishing studio with AI brand scanning.',
    images: ['/logo.png'],
  },
};

export const viewport = {
  themeColor: '#1465f4',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
