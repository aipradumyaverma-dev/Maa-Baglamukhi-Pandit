import type { Metadata } from 'next';
import { FAQSection } from '@/components/sections/FAQSection';
import { getFAQSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'सामान्य प्रश्न (FAQ) | माँ बगलामुखी हवन एवं मंदिर जानकारी',
  description:
    'माँ बगलामुखी हवन, पूजन विधि, घर पर हवन सुविधा, सामग्री, समय और बुकिंग प्रक्रिया से जुड़े अक्सर पूछे जाने वाले प्रश्न।',
};

export default function FAQPage() {
  const faqSchema = getFAQSchema();
  return (
    <main className="bg-temple-sanctum min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FAQSection />
    </main>
  );
}
