import type { Metadata } from 'next';
import { FestivalsSection } from '@/components/sections/FestivalsSection';

export const metadata: Metadata = {
  title: 'मंदिर के प्रमुख पर्व एवं उत्सव | Festivals at Maa Baglamukhi Temple Nalkheda',
  description:
    'चैत्र एवं शारदीय नवरात्रि, माँ बगलामुखी प्राकट्य जयंती एवं गुप्त नवरात्रि उत्सव की विस्तृत जानकारी व विशेष अनुष्ठान बुकिंग।',
};

export default function FestivalsPage() {
  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FestivalsSection />
      </div>
    </main>
  );
}
