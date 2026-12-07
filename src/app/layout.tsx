import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LanguageProvider } from '@/components/layout/LanguageContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileBottomBar } from '@/components/layout/MobileBottomBar';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { getHinduTempleSchema } from '@/lib/seo';

export const viewport: Viewport = {
  themeColor: '#1A0607',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://baglamukhinalkheda.org'),
  title: {
    default: 'माँ बगलामुखी माता मंदिर एवं पंडित जी नलखेड़ा | Maa Baglamukhi Temple',
    template: '%s | माँ बगलामुखी पंडित जी नलखेड़ा',
  },
  description:
    'नलखेड़ा (आगर मालवा, म.प्र.) स्थित श्री माँ बगलामुखी माता मंदिर के दर्शन, समय, इतिहास तथा पंडित अविनाश बैरागी द्वारा हवन, पूजन, मंत्र जाप और अनुष्ठान बुकिंग सेवा।',
  keywords: [
    'Maa Baglamukhi Temple Nalkheda',
    'Maa Baglamukhi Pandit Ji',
    'Baglamukhi Havan Nalkheda',
    'Baglamukhi Pujan',
    'Baglamukhi Anushthan',
    'Baglamukhi Havan Booking',
    'Baglamukhi Home Havan',
    'Maa Baglamukhi Mantra Jaap',
    'बगलामुखी मंदिर नलखेड़ा',
    'बगलामुखी हवन नलखेड़ा',
    'बगलामुखी पूजा',
    'बगलामुखी अनुष्ठान',
  ],
  authors: [{ name: 'Maa Baglamukhi Temple & Pandit Avinash Bairagi, Nalkheda' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'hi_IN',
    url: '/',
    title: 'माँ बगलामुखी माता मंदिर एवं पंडित जी नलखेड़ा',
    description:
      'आस्था, शक्ति, साधना और भक्ति का पावन धाम। नलखेड़ा मंदिर जानकारी तथा हवन, पूजन, मंत्र जाप व अनुष्ठान enquiry सेवा।',
    siteName: 'माँ बगलामुखी माता मंदिर एवं पंडित जी – नलखेड़ा',
    images: [
      {
        url: '/images/mata-rani-hero.png',
        width: 1200,
        height: 630,
        alt: 'श्री माँ बगलामुखी माता मंदिर नलखेड़ा',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'माँ बगलामुखी माता मंदिर एवं पंडित जी नलखेड़ा',
    description: 'आस्था, शक्ति, साधना और भक्ति का पावन धाम • नलखेड़ा (आगर मालवा, म.प्र.)',
    images: ['/images/mata-rani-hero.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getHinduTempleSchema();

  return (
    <html lang="hi" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;800;900&family=Noto+Serif+Devanagari:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col font-sans bg-temple-darkBg text-pitambara-100">
        <LanguageProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <FloatingWhatsApp />
          <MobileBottomBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
