'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, Sparkles, ArrowRight } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { TEMPLE_DATA } from '@/lib/templeData';

export const FestivalsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-b from-temple-sanctum via-temple-darkBg to-temple-sanctum relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('वार्षिक धार्मिक उत्सव', 'Sacred Annual Festivals')}
          title={t('सिद्धपीठ नलखेड़ा के प्रमुख पर्व एवं उत्सव', 'Major Temple Festivals & Occasions')}
          subtitle={t(
            'वर्ष भर माँ बगलामुखी धाम में मनाए जाने वाले विशिष्ट धार्मिक पर्व, जहाँ विशेष आहुतियां एवं अनुष्ठान सम्पन्न होते हैं।',
            'Grand festive occasions observed at Nalkheda Siddhapeeth marked by continuous havan and spiritual fervor.'
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TEMPLE_DATA.festivals.map((fest, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-3xl bg-temple-maroon/70 border border-pitambara-500/30 hover:border-pitambara-400/60 transition-all shadow-sanctum flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-pitambara-400 text-xs font-semibold">
                    <Calendar className="w-4 h-4 text-pitambara-400" />
                    <span>{t(fest.monthHi, fest.monthEn)}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-serif bg-pitambara-500/20 text-pitambara-300 border border-pitambara-400/30">
                    {t('विशेष पर्व', 'Special Occasion')}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-serif font-bold text-pitambara-100">
                  {t(fest.titleHi, fest.titleEn)}
                </h3>

                <p className="text-xs sm:text-sm text-pitambara-200/80 leading-relaxed font-sans">
                  {t(fest.descriptionHi, fest.descriptionEn)}
                </p>
              </div>

              <div className="pt-3 border-t border-pitambara-500/20 flex items-center justify-between">
                <div className="text-[11px] text-pitambara-300">
                  <span className="font-semibold text-pitambara-400">{t('महत्व: ', 'Significance: ')}</span>
                  <span>{t(fest.importanceHi, fest.importanceEn)}</span>
                </div>

                <Link
                  href="/puja-havan"
                  className="px-3.5 py-1.5 rounded-full text-xs font-serif font-bold text-temple-maroon bg-pitambara-400 hover:bg-pitambara-300 transition-colors shrink-0 flex items-center space-x-1"
                >
                  <span>{t('पर्व पूजा बुक करें', 'Book')}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
