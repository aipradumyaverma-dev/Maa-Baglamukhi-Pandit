'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Flame, Sparkles, ArrowRight, Home, Building2 } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';

export const SpecialAnushthanSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-temple-sanctum relative overflow-hidden border-t border-pitambara-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('विशेष हवन एवं अनुष्ठान', 'Special Havan & Anushthan')}
          title={t('मंदिर एवं घर पर विशेष हवन व अनुष्ठान व्यवस्था', 'Temple & Home-Visit Havan Arrangements')}
          subtitle={t(
            'श्रद्धालुओं की सुविधा अनुसार नलखेड़ा माँ बगलामुखी मंदिर में अथवा आपके अपने घर पर विधिपूर्वक धार्मिक अनुष्ठान।',
            'Organized either at Shri Maa Baglamukhi Temple in Nalkheda or at your home residence subject to Pandit Ji’s availability.'
          )}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Temple Havan */}
          <div className="rounded-3xl bg-temple-maroon/70 border border-pitambara-500/35 overflow-hidden shadow-sanctum flex flex-col">
            <div className="relative h-52 w-full">
              <Image
                src="/images/havan.png"
                alt="नलखेड़ा मंदिर हवन"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-temple-maroon via-temple-maroon/30 to-transparent" />
              <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-pitambara-400 text-temple-maroon text-xs font-serif font-bold flex items-center space-x-1.5">
                <Building2 className="w-3.5 h-3.5" />
                <span>{t('विकल्प 1: नलखेड़ा मंदिर में', 'Option A: At Nalkheda Temple')}</span>
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-bold text-pitambara-100">
                  {t('माँ बगलामुखी मंदिर, नलखेड़ा में हवन एवं पूजन', 'Havan & Pujan at Maa Baglamukhi Temple, Nalkheda')}
                </h3>
                <p className="text-xs sm:text-sm text-pitambara-200/85 leading-relaxed">
                  {t(
                    'नलखेड़ा सिद्धपीठ में माँ बगलामुखी हवन, मंत्र जाप एवं विशेष अनुष्ठान के लिए आप पूर्व में enquiry भेज सकते हैं। पंडित अविनाश बैरागी जी समय, सामग्री और संकल्प की संपूर्ण व्यवस्था में मार्गदर्शन करेंगे।',
                    'Submit an advance enquiry for Havan, Mantra Jaap, or Anushthan at Nalkheda Siddhapeeth. Pandit Avinash Bairagi will coordinate timing, samagri, and Sankalp details.'
                  )}
                </p>
              </div>
              <Link
                href="/havan-booking?location=temple"
                className="inline-flex items-center space-x-2 text-xs font-serif font-bold text-pitambara-300 hover:text-pitambara-100"
              >
                <Flame className="w-4 h-4 text-pitambara-400" />
                <span>{t('मंदिर हवन के लिए Enquiry भेजें', 'Request Temple Havan')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 2: Home Visit Havan */}
          <div className="rounded-3xl bg-temple-maroon/70 border border-pitambara-500/35 overflow-hidden shadow-sanctum flex flex-col">
            <div className="relative h-52 w-full">
              <Image
                src="/images/puja.png"
                alt="घर पर माँ बगलामुखी पूजा एवं हवन"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-temple-maroon via-temple-maroon/30 to-transparent" />
              <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-pitambara-400 text-temple-maroon text-xs font-serif font-bold flex items-center space-x-1.5">
                <Home className="w-3.5 h-3.5" />
                <span>{t('विकल्प 2: भक्त के घर / अन्य स्थान पर', 'Option B: Home Visit / Other City')}</span>
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-bold text-pitambara-100">
                  {t('भक्त के घर अथवा अन्य शहर में पूजा एवं हवन', 'Home Visit Puja, Havan & Griha Shanti')}
                </h3>
                <p className="text-xs sm:text-sm text-pitambara-200/85 leading-relaxed">
                  {t(
                    'जो भक्त अपने घर पर माँ बगलामुखी पूजा, हवन, नवग्रह शांति या गृह शांति अनुष्ठान करवाना चाहते हैं, वे अपना शहर, पता व पसंदीदा तिथि भेज सकते हैं। यात्रा एवं तिथि की स्वीकृति पंडित जी की उपलब्धता के अनुसार दी जाएगी।',
                    'Devotees wishing to host Maa Baglamukhi Pujan, Havan, or Griha Shanti at home or in another city may submit their full address and preferred date, subject to Pandit Ji’s schedule and approval.'
                  )}
                </p>
              </div>
              <Link
                href="/havan-booking?location=home"
                className="inline-flex items-center space-x-2 text-xs font-serif font-bold text-pitambara-300 hover:text-pitambara-100"
              >
                <Sparkles className="w-4 h-4 text-pitambara-400" />
                <span>{t('होम विजिट के लिए Enquiry भेजें', 'Request Home Visit Ritual')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
