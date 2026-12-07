'use client';

import React from 'react';
import { ShieldCheck, HeartHandshake, CalendarCheck, MessageCircle } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';

export const WhyChooseSection: React.FC = () => {
  const { t } = useLanguage();

  const items = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-pitambara-400" />,
      titleHi: 'पारंपरिक एवं मर्यादित वैदिक विधि',
      titleEn: 'Respectful Traditional Observance',
      descHi: 'सभी पूजा व हवन सात्विक आचार, शुद्ध संकल्प और पारंपरिक नियमों के अनुरूप सम्पन्न कराए जाते हैं।',
      descEn: 'Rituals are conducted with proper Sankalp, purity, and traditional Vedic discipline.',
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-pitambara-400" />,
      titleHi: 'मंदिर एवं घर दोनों स्थानों पर सुविधा',
      titleEn: 'Temple & Home Visit Flexibility',
      descHi: 'नलखेड़ा मंदिर आने वाले भक्तों के साथ-साथ घर पर अनुष्ठान चाहने वाले परिवारों के लिए भी सेवा उपलब्ध।',
      descEn: 'Coordinations available both for pilgrims visiting Nalkheda and families hosting rituals at home.',
    },
    {
      icon: <CalendarCheck className="w-6 h-6 text-pitambara-400" />,
      titleHi: 'स्पष्ट संवाद व पूर्व पुष्टि',
      titleEn: 'Transparent Coordination',
      descHi: 'तिथि, सामग्री, समय एवं शुल्क की पूरी जानकारी पंडित जी से चर्चा के बाद स्पष्ट रूप से तय की जाती है।',
      descEn: 'Dates, samagri checklists, travel, and dakshina are transparently discussed prior to confirmation.',
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-pitambara-400" />,
      titleHi: 'सरल ऑनलाइन एवं WhatsApp सहायता',
      titleEn: 'Easy Enquiry & WhatsApp Support',
      descHi: 'भक्त बिना किसी जटिल प्रक्रिया के वेबसाइट फॉर्म या WhatsApp द्वारा सीधे जानकारी प्राप्त कर सकते हैं।',
      descEn: 'Devotees can easily connect via online enquiry or WhatsApp without complicated steps.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-temple-darkBg via-temple-maroon/35 to-temple-sanctum relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t('हमारी सेवा की विशेषताएं', 'Why Choose Our Services')}
          title={t('श्रद्धा, पारदर्शिता एवं सहज समन्वय', 'Devotion, Clarity & Personal Coordination')}
          subtitle={t(
            'भक्तों के लिए सरल, मर्यादित और प्रामाणिक धार्मिक सेवा मार्गदर्शन।',
            'Sincere, transparent, and accessible religious service coordination for devotees.'
          )}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-temple-maroon/65 border border-pitambara-500/30 space-y-3 hover:border-pitambara-400/60 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-temple-darkBg border border-pitambara-500/40 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-base font-serif font-bold text-pitambara-100">
                {t(item.titleHi, item.titleEn)}
              </h3>
              <p className="text-xs text-pitambara-200/80 leading-relaxed">
                {t(item.descHi, item.descEn)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
