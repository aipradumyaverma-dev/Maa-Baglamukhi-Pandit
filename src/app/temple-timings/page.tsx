import type { Metadata } from 'next';
import { TimingsWidget } from '@/components/sections/TimingsWidget';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TEMPLE_DATA } from '@/lib/templeData';

export const metadata: Metadata = {
  title: 'मंदिर के दर्शन एवं आरती का समय | Maa Baglamukhi Temple Timings Nalkheda',
  description:
    'माँ बगलामुखी मंदिर नलखेड़ा के दैनिक दर्शन समय, प्रातः मंगला आरती, दोपहर राजभोग, संध्या महा आरती एवं कपाट बंद होने का आधिकारिक समय।',
};

export default function TempleTimingsPage() {
  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <TimingsWidget />

        {/* Detailed Guidelines for Visiting Devotees */}
        <div className="max-w-4xl mx-auto mt-12 p-8 rounded-3xl bg-temple-maroon/70 border border-pitambara-500/30 space-y-4">
          <h3 className="text-xl font-serif font-bold text-pitambara-100">
            श्रद्धालुओं हेतु आवश्यक दर्शन दिशानिर्देश
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-pitambara-200/90 list-disc pl-5 leading-relaxed">
            <li>
              <strong>वस्त्र संहिता (Dress Code):</strong> मंदिर परिसर में पारंपरिक एवं शालीन भारतीय वस्त्र (धोती-कुर्ता, कुर्ता-पायजामा अथवा साड़ी/सूट) पहनकर आना श्रेयस्कर है।
            </li>
            <li>
              <strong>पीला रंग:</strong> दर्शन एवं हवन के समय पीले रंग के वस्त्र धारण करना माँ बगलामुखी की आराधना में अत्यंत शुभ माना गया है।
            </li>
            <li>
              <strong>हवन समय:</strong> पावन हवन प्रातः 7:00 बजे से दोपहर 12:00 बजे तक एवं अपराह्न 2:00 बजे से सायं 6:00 बजे तक सम्पन्न कराया जाता है। पूर्व बुकिंग वाले यजमानों को प्राथमिकता दी जाती है।
            </li>
            <li>
              <strong>प्रसाद एवं भोग:</strong> मंदिर परिसर में शुद्ध घी के बेसन के लड्डू एवं पीताम्बरी सामग्री सुलभता से उपलब्ध है।
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
