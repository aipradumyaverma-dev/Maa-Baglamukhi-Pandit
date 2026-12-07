'use client';

import React from 'react';
import { ListChecks, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';

export const BookingProcessSection: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    {
      num: '01',
      icon: <ListChecks className="w-6 h-6 text-pitambara-300" />,
      titleHi: 'धार्मिक सेवा चुनें',
      titleEn: 'Select Service',
      descHi: 'माँ बगलामुखी हवन, पूजन, मंत्र जाप, विशेष अनुष्ठान या अन्य वैदिक पूजा का चयन करें।',
      descEn: 'Choose Maa Baglamukhi Havan, Pujan, Mantra Jaap, Anushthan, or another Vedic ritual.',
    },
    {
      num: '02',
      icon: <MapPin className="w-6 h-6 text-pitambara-300" />,
      titleHi: 'स्थान एवं तिथि बताएं',
      titleEn: 'Choose Location & Date',
      descHi: 'नलखेड़ा मंदिर, अपना घर या अन्य स्थान चुनें तथा पसंदीदा तिथि और समय दर्ज करें।',
      descEn: 'Pick Nalkheda Temple, your own home, or another location with your preferred date.',
    },
    {
      num: '03',
      icon: <Send className="w-6 h-6 text-pitambara-300" />,
      titleHi: 'ऑनलाइन Enquiry भेजें',
      titleEn: 'Submit Enquiry',
      descHi: 'सबमिट करते ही आपको संदर्भ क्रमांक (Reference ID) एवं WhatsApp संपर्क विकल्प मिलेगा।',
      descEn: 'Receive an instant Reference ID and direct WhatsApp coordination link.',
    },
    {
      num: '04',
      icon: <CheckCircle2 className="w-6 h-6 text-pitambara-300" />,
      titleHi: 'पंडित जी द्वारा पुष्टि',
      titleEn: 'Pandit Ji Confirmation',
      descHi: 'पंडित जी उपलब्धता, समय, सामग्री, यात्रा व शुल्क पर चर्चा के बाद ही बुकिंग पुष्ट (Confirm) करते हैं।',
      descEn: 'Pandit Ji discusses availability, samagri, travel, and charges before confirming.',
    },
  ];

  return (
    <section className="py-16 bg-temple-darkBg relative overflow-hidden border-t border-pitambara-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t('सरल एवं पारदर्शी प्रक्रिया', 'Simple Booking Workflow')}
          title={t('हवन एवं पूजन बुकिंग कैसे काम करती है?', 'How Booking & Confirmation Works')}
          subtitle={t(
            'कोई भी बुकिंग बिना पंडित जी की समीक्षा व पुष्टि के स्वतः पक्की नहीं मानी जाती।',
            'Every enquiry is personally reviewed by Pandit Ji before final confirmation.'
          )}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <div
              key={s.num}
              className="p-6 rounded-3xl bg-temple-maroon/60 border border-pitambara-500/30 relative overflow-hidden space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-pitambara-500/15 border border-pitambara-400/40 flex items-center justify-center">
                  {s.icon}
                </div>
                <span className="text-2xl font-serif font-extrabold text-pitambara-400/30">
                  {s.num}
                </span>
              </div>
              <h3 className="text-base font-serif font-bold text-pitambara-100">
                {t(s.titleHi, s.titleEn)}
              </h3>
              <p className="text-xs text-pitambara-200/80 leading-relaxed">
                {t(s.descHi, s.descEn)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
