import type { Metadata } from 'next';
import { HowToReachSection } from '@/components/sections/HowToReachSection';

export const metadata: Metadata = {
  title: 'नलखेड़ा मंदिर कैसे पहुंचे? | How to Reach Maa Baglamukhi Temple Nalkheda',
  description:
    'इंदौर, उज्जैन, भोपाल व कोटा से माँ बगलामुखी माता मंदिर नलखेड़ा (आगर मालवा) पहुंचने के लिए नजदीकी हवाई अड्डे, रेलवे स्टेशन एवं बस/सड़क मार्ग की जानकारी।',
};

export default function HowToReachPage() {
  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <HowToReachSection />
      </div>
    </main>
  );
}
