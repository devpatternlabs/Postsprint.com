import './globals.css';

export const metadata = {
  title: 'PostSprint AI — AI Social Media Management & 30-Day Script Studio | Dev Pattern Labs',
  description: 'Understand your business from your website and authorized social accounts. Generate a plan-based 30-day content calendar across 6 pillars, create platform-specific scripts in AI Script Studio, and publish across 7 social platforms.',
  keywords: 'PostSprint AI, Dev Pattern Labs, social media management, 30-day content calendar, AI script studio, Instagram scheduler, LinkedIn publisher, YouTube shorts planner, TikTok posting, Pinterest API, X threads',
  metadataBase: new URL('https://postsprintai.devpatternlabs.com'),
  alternates: {
    canonical: 'https://postsprintai.devpatternlabs.com',
  },
  openGraph: {
    title: 'PostSprint AI by Dev Pattern Labs — Plan. Create. Schedule. Grow.',
    description: 'Understand your business from your website, generate a strategic 30-day content calendar across 6 core pillars, create platform-specific scripts, and publish across 7 major networks.',
    url: 'https://postsprintai.devpatternlabs.com',
    siteName: 'PostSprint AI',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'PostSprint AI by Dev Pattern Labs',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PostSprint AI by Dev Pattern Labs',
    description: 'AI-powered social media planning, script studio & publishing SaaS across 7 platforms.',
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
