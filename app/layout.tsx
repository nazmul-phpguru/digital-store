import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CodeMarket - Premium Web Scripts, PHP Apps & Source Code Marketplace',
  description: 'Buy and sell verified PHP scripts, Next.js web applications, WordPress plugins, and mobile app source codes with instant downloads, active domain licenses, and 100% merchant compliance.',
  metadataBase: new URL('https://codemarket.io'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'CodeMarket - Premium Web Scripts & Source Code Marketplace',
    description: 'Verified PHP scripts, Next.js apps, plugins, and mobile source code. 100% merchant approved with instant download and active domain licenses.',
    url: 'https://codemarket.io',
    siteName: 'CodeMarket',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'OnlineStore',
              'name': 'CodeMarket',
              'url': 'https://codemarket.io',
              'description': 'Verified digital marketplace for premium web scripts, PHP applications, plugins, and mobile source codes.',
              'paymentAccepted': 'Credit Card, PayPal, Stripe',
              'currenciesAccepted': 'USD',
              'address': {
                '@type': 'PostalAddress',
                'streetAddress': '100 Market Tower, Suite 800',
                'addressLocality': 'San Francisco',
                'addressRegion': 'CA',
                'postalCode': '94105',
                'addressCountry': 'US'
              }
            })
          }}
        />
        {children}
      </body>
    </html>
  );
}

