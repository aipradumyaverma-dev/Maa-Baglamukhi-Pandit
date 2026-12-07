import { TEMPLE_DATA } from './templeData';

export function getHinduTempleSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['HinduTemple', 'PlaceOfWorship', 'TouristAttraction'],
    name: TEMPLE_DATA.nameHi,
    alternateName: [
      TEMPLE_DATA.nameEn,
      'Maa Baglamukhi Mandir Nalkheda',
      'Baglamukhi Mata Mandir Nalkheda',
      'Maa Pitambara Siddhapeeth Nalkheda',
    ],
    description: TEMPLE_DATA.historySummaryHi,
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://baglamukhinalkheda.org',
    telephone: TEMPLE_DATA.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Lakhundar Riverbank, Mandir Road',
      addressLocality: 'Nalkheda',
      addressRegion: 'Madhya Pradesh',
      postalCode: TEMPLE_DATA.pinCode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '23.8366',
      longitude: '76.2236',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '05:30',
        closes: '12:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '13:30',
        closes: '22:00',
      },
    ],
    image: [
      `${process.env.NEXT_PUBLIC_SITE_URL || ''}/images/mata-rani-hero.png`,
      `${process.env.NEXT_PUBLIC_SITE_URL || ''}/images/temple.png`,
      `${process.env.NEXT_PUBLIC_SITE_URL || ''}/images/havan.png`,
    ],
    hasMap: TEMPLE_DATA.googleMapsUrl,
    isAccessibleForFree: true,
  };
}

export function getFAQSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: TEMPLE_DATA.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.questionHi,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answerHi,
      },
    })),
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
