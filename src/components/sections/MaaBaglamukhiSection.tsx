'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, HeartHandshake, Shield, Sun, ArrowRight } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { TEMPLE_DATA } from '@/lib/templeData';

export const MaaBaglamukhiSection: React.FC = () => {
  const { t } = useLanguage();

  const offerings = [
    {
      nameHi: 'पीले वस्त्र एवं चुनरी',
      nameEn: 'Yellow Vastra & Chunari',
      descHi: 'माता को पीताम्बर वस्त्र अत्यंत प्रिय हैं, जो ज्ञान व ओज के परिचायक हैं।',
      descEn: 'Yellow garments symbolize supreme consciousness and auspiciousness.',
    },
    {
      nameHi: 'पीले पुष्प (गेंदा व कनेर)',
      nameEn: 'Yellow Marigolds & Oleander',
      descHi: 'अर्चना में ताजे पीले गेंदे व कनेर के पुष्पों की माला माँ को अर्पित की जाती है।',
      descEn: 'Fresh yellow marigold garlands offered in shodashopachar rituals.',
    },
    {
      nameHi: 'हल्दी की साबुत गांठें',
      nameEn: 'Whole Turmeric Roots (Haldi)',
      descHi: 'हवन व जप में हल्दी की माला व गांठों का विशेष महत्व माना गया है।',
      descEn: 'Turmeric beads and roots hold paramount sacred power in Baglamukhi japa.',
    },
    {
      nameHi: 'बेसन के लड्डू व पीत नैवेद्य',
      nameEn: 'Besan Ladoo & Yellow Bhog',
      descHi: 'चने की दाल, बेसन के लड्डू व केसरिया पेड़े का दिव्य भोग लगाया जाता है।',
      descEn: 'Pure chickpea flour sweets and saffron offerings consecrated daily.',
    },
  ];

  return (
    <section className="py-20 bg-temple-sanctum relative overflow-hidden border-t border-b border-pitambara-500/25">
      {/* Background Subtle Mandala */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-pitambara-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('माँ पीताम्बरा दिव्य स्वरूप', 'Divine Form of Pitambara')}
          title={t('माँ बगलामुखी: अष्टम महाविद्या', 'Maa Baglamukhi: The 8th Mahavidya')}
          subtitle={t(
            'सत्य, वाणी, स्तम्भन और विजय की अधिष्ठात्री माँ बगलामुखी के पावन स्वरूप एवं पूजन का आध्यात्मिक महत्व।',
            'Spiritual significance, sacred symbolism, and devotional worship of Maa Pitambara.'
          )}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Iconography & Philosophy (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-xs sm:text-sm md:text-base text-pitambara-100/90 leading-relaxed font-sans">
              <p>
                {t(TEMPLE_DATA.deitySignificanceHi, TEMPLE_DATA.deitySignificanceEn)}
              </p>
              <p className="text-pitambara-200/80 text-xs sm:text-sm">
                {t(
                  '"बगला" शब्द संस्कृत के "वल्गा" से व्युत्पन्न है, जिसका अर्थ "लगाम" अथवा "स्तम्भन" होता है। माँ अपने साधक के अंतःकरण के काम, क्रोध, लोभ, मोह रूपी आंतरिक शत्रुओं तथा बाह्य संसार के विरोधियों की वाणी व कुचेष्टाओं को निष्प्रभावी कर देती हैं।',
                  'The sacred name Bagla originates from the Sanskrit root "Valga", meaning bridle or control. She neutralizes the inner adversaries of greed, anger, and ego, as well as external injustices and unwarranted hostility.'
                )}
              </p>
            </div>

            {/* Sacred Mantra Box */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-temple-maroon to-temple-darkBg border border-pitambara-400/40 shadow-divine-sm">
              <span className="text-[10px] text-pitambara-400 font-bold uppercase tracking-widest block mb-1">
                ॥ सिद्ध महामंत्र ॥
              </span>
              <p className="text-xs sm:text-sm font-serif font-bold text-pitambara-200 leading-relaxed">
                {TEMPLE_DATA.mantra}
              </p>
            </div>

            {/* Sacred Offerings (पीताम्बरी सामग्री) */}
            <div className="space-y-3">
              <h4 className="text-xs sm:text-sm font-serif font-bold text-pitambara-300 uppercase tracking-wider">
                {t('माँ को प्रिय पावन सामग्रियां (Sacred Offerings):', 'Sacred Offerings to Maa Pitambara:')}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {offerings.map((item, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-black/25 border border-pitambara-500/20 flex items-start space-x-2.5"
                  >
                    <div className="w-2 h-2 rounded-full bg-pitambara-400 mt-1.5 shrink-0" />
                    <div>
                      <h5 className="text-xs font-bold font-serif text-pitambara-200">
                        {t(item.nameHi, item.nameEn)}
                      </h5>
                      <p className="text-[11px] text-pitambara-200/70">
                        {t(item.descHi, item.descEn)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/maa-baglamukhi"
                className="inline-flex items-center space-x-2 text-xs sm:text-sm font-serif font-semibold text-pitambara-300 hover:text-pitambara-100 transition-colors"
              >
                <span>{t('माँ बगलामुखी के संपूर्ण रहस्य व साधना विधि जानें', 'Explore Deeper Sadhana & Spiritual Mysteries')}</span>
                <ArrowRight className="w-4 h-4 text-pitambara-400" />
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Centerpiece (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-3xl overflow-hidden p-2.5 bg-gradient-to-tr from-pitambara-500/50 via-temple-red/30 to-pitambara-300/40 border-2 border-pitambara-400 shadow-divine-lg">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-temple-darkBg">
                <Image
                  src="/images/havan-kund-real.jpg"
                  alt="माँ पीताम्बरा पूजन एवं वैदिक हवन कुंड"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 512px"
                  className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-temple-darkBg via-transparent to-transparent opacity-75" />
                
                <div className="absolute bottom-4 left-4 right-4 text-center p-3 rounded-xl bg-temple-maroon/90 backdrop-blur-md border border-pitambara-500/40">
                  <p className="text-xs font-serif font-bold text-pitambara-200">
                    {t('पीताम्बरा षोडशोपचार पूजन एवं हवन', 'Pitambara Puja & Sacred Havan')}
                  </p>
                  <p className="text-[10px] text-pitambara-300/80">
                    {t('नलखेड़ा सिद्धपीठ में नित्य आराधना', 'Daily Sanctified Adoration')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
