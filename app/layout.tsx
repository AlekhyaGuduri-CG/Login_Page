import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'CampaignMaster - AI-Powered Email Campaigns',
  description: 'Smart email campaigns made simple with AI-powered content generation, automated sending, and detailed analytics.',
  keywords: ['email marketing', 'AI content', 'email campaigns', 'marketing automation'],
  authors: [{ name: 'CampaignMaster Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#1C489C',
  openGraph: {
    title: 'CampaignMaster - AI-Powered Email Campaigns',
    description: 'Smart email campaigns made simple with AI-powered content generation',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CampaignMaster - AI-Powered Email Campaigns',
    description: 'Smart email campaigns made simple with AI-powered content generation',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}