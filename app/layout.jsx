import './globals.css';

export const metadata = {
  title: 'DPL Social AI — AI Social Media Management & 30-Day Script Studio',
  description: 'Understand your business from your website and social accounts. Generate a strategic 30-day content plan, create platform-specific scripts in AI Script Studio, and publish across 7 major platforms from one dashboard.',
  keywords: 'DPL Social AI, Dev Pattern Labs, social media management, 30-day content calendar, AI script studio, Instagram scheduler, LinkedIn publisher, YouTube shorts planner, TikTok posting, Pinterest API, X threads',
  metadataBase: new URL('https://postsprint.devpatternlabs.com'),
  alternates: {
    canonical: 'https://postsprint.devpatternlabs.com',
  },
  openGraph: {
    title: 'DPL Social AI by Dev Pattern Labs — Plan. Create. Schedule. Grow.',
    description: 'Understand your business from your website, generate a strategic 30-day content plan across 6 core pillars, create platform-specific scripts, and publish across 7 major networks.',
    url: 'https://postsprint.devpatternlabs.com',
    siteName: 'DPL Social AI',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'DPL Social AI Studio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DPL Social AI by Dev Pattern Labs',
    description: 'AI-powered social media management SaaS across 7 platforms with 30-day concept planning.',
    images: ['/logo.png'],
  },
};

export const viewport = {
  themeColor: '#173b70',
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
