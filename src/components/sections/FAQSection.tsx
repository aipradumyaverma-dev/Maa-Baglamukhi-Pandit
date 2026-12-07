'use client';

import React, { useEffect, useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { DEFAULT_FAQS } from '@/lib/defaultSeed';

interface FAQType {
  _id?: string;
  category: string;
  questionHi: string;
  questionEn: string;
  answerHi: string;
  answerEn: string;
}

export const FAQSection: React.FC = () => {
  const { t } = useLanguage();
  const [faqs, setFaqs] = useState<FAQType[]>(DEFAULT_FAQS);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  useEffect(() => {
    fetch('/api/faqs')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.faqs) && data.faqs.length > 0) {
          setFaqs(data.faqs);
        }
      })
      .catch(() => {});
  }, []);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-temple-sanctum relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('भक्तों के सामान्य प्रश्न', 'Devotee Queries & FAQs')}
          title={t('अक्सर पूछे जाने वाले प्रश्न (FAQ)', 'Frequently Asked Questions')}
          subtitle={t(
            'माँ बगलामुखी हवन, मंदिर पूजा, होम विजिट सुविधा, समय, सामग्री और बुकिंग प्रक्रिया से जुड़े प्रामाणिक उत्तर।',
            'Clear answers regarding Maa Baglamukhi Havan, temple & home-visit puja, timings, samagri, and booking coordination.'
          )}
        />

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq._id || idx}
                className="rounded-2xl bg-temple-maroon/70 border border-pitambara-500/25 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between space-x-3 focus:outline-none"
                >
                  <div className="flex items-center space-x-3">
                    <HelpCircle className="w-4 h-4 text-pitambara-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-serif font-bold text-pitambara-100">
                      {t(faq.questionHi, faq.questionEn)}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-pitambara-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-pitambara-300' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-pitambara-200/85 leading-relaxed font-sans border-t border-pitambara-500/15">
                    {t(faq.answerHi, faq.answerEn)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
