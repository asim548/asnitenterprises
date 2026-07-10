import { Inter } from 'next/font/google';
import './globals.css';
import ConditionalLayout from '../components/ConditionalLayout';
import Providers from '../components/Providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://asnitengineering.com'),
  title: 'ASNIT Enterprises & Consultants | Engineering Excellence Pakistan',
  description:
    "ASNIT Enterprises & Consultants — Pakistan's trusted engineering and consultancy firm specializing in power distribution, smart grid, IT solutions, and renewable energy.",
  keywords:
    'engineering consultancy Pakistan, power distribution, smart metering, AMI, DISCO, NEPRA, WAPDA, EPC contractor Multan',
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  openGraph: {
    title: 'ASNIT Enterprises & Consultants',
    description:
      'Power Solution and Total Quality Management — Engineering Excellence · Reliable Delivery · Sustainable Solutions',
    url: 'https://asnitengineering.com',
    siteName: 'ASNIT Enterprises & Consultants',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/images/logo.png', width: 512, height: 512, alt: 'ASNIT Enterprises' }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          <ConditionalLayout>{children}</ConditionalLayout>
        </Providers>
      </body>
    </html>
  );
}
