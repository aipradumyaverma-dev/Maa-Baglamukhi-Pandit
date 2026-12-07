import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';

export const metadata: Metadata = {
  title: 'मंदिर संपर्क एवं सहायता केंद्र | Contact Maa Baglamukhi Temple Nalkheda',
  description:
    'माँ बगलामुखी माता मंदिर, नलखेड़ा (आगर मालवा) का आधिकारिक फोन नंबर, व्हाट्सएप, ईमेल, पता एवं दर्शन/पूजा सहायता केंद्र।',
};

export default function ContactPage() {
  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <ContactSection />
      </div>
    </main>
  );
}
