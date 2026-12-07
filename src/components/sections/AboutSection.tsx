'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Flame, Compass, Sparkles, ArrowRight } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { TEMPLE_DATA } from '@/lib/templeData';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  const keyFeatures = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-pitambara-400" />,
      titleHi: 'महाभारत कालीन इतिहास',
      titleEn: 'Mahabharata Heritage',
      descHi: 'भगवान श्रीकृष्ण के परामर्श पर महाराज युधिष्ठिर द्वारा कौरवों पर विजय हेतु विशेष अनुष्ठान स्थल।',
      descEn: 'Consecrated by King Yudhishthira under Lord Krishna’s guidance for victory in the Mahabharata.',
    },
    {
      icon: <Flame className="w-5 h-5 text-pitambara-400" />,
      titleHi: 'अविराम अखण्ड ज्योति',
      titleEn: 'Centuries-Old Akhand Jyot',
      descHi: 'गर्भगृह में सदियों से निरंतर प्रज्वलित पावन दीपक, जो साधकों को ऊर्जा व संबल प्रदान करता है।',
      descEn: 'The ever-burning sacred flame radiating spiritual energy and protection across centuries.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-pitambara-400" />,
      titleHi: 'त्रिशक्ति का दिव्य संगम',
      titleEn: 'Divine Trishakti Presence',
      descHi: 'गर्भगृह में माँ बगलामुखी के साथ भगवान हनुमान एवं भैरव जी की पावन प्रतिष्ठा।',
      descEn: 'Unique sanctum sanctified by the simultaneous presence of Maa Baglamukhi, Lord Hanuman, and Bhairav.',
    },
    {
      icon: <Compass className="w-5 h-5 text-pitambara-400" />,
      titleHi: 'लखुंदर नदी का पावन तट',
      titleEn: 'Lakhundar Riverbank',
      descHi: 'प्राकृतिक शांति व तांत्रिक सिद्धियों से परिपूर्ण वातावरण जो ध्यान व जप के लिए आदर्श है।',
      descEn: 'Sacred riverfront ambience naturally conducive for deep meditation, japa, and Vedic havan.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-temple-sanctum via-temple-darkBg to-temple-sanctum relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('सिद्धपीठ परिचय एवं इतिहास', 'Siddhapeeth Heritage')}
          title={t('नलखेड़ा माँ बगलामुखी का पावन इतिहास', 'The Sacred Heritage of Nalkheda')}
          subtitle={t(
            'आस्था, शक्ति और विजय का वह दिव्य धाम जहाँ सदियों से साधक अपनी समस्त बाधाओं के निवारण हेतु आते हैं।',
            'The revered sanctuary of faith, power, and righteousness where millions seek solace and triumph.'
          )}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Authentic Temple Architecture Visual (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-pitambara-400/40 shadow-sanctum bg-temple-maroon/40 aspect-[4/3]">
              <Image
                src="/images/nalkheda-temple.jpg"
                alt="श्री माँ बगलामुखी मंदिर नलखेड़ा"
                fill
                quality={95}
                sizes="(max-width: 1024px) 100vw, 481px"
                className="object-cover object-[60%_center] transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-temple-darkBg/90 via-transparent to-transparent" />

              {/* <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-temple-maroon/90 backdrop-blur-md border border-pitambara-500/40">
                <span className="text-[10px] text-pitambara-400 uppercase tracking-widest font-semibold block">
                  ॥ पावन तीर्थ ॥
                </span>
                <span className="text-sm font-serif font-bold text-pitambara-100">
                  {t('लखुंदर नदी तट, नलखेड़ा (आगर मालवा)', 'Lakhundar Riverbank, Nalkheda')}
                </span>
              </div> */}
            </div>
          </div>

          {/* Right Column: Historical Narrative & Key Highlights (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-xs sm:text-sm md:text-base text-pitambara-100/90 leading-relaxed font-sans">
              <p>
                {t(TEMPLE_DATA.historySummaryHi, TEMPLE_DATA.historySummaryEn)}
              </p>
              <p className="text-pitambara-200/80 text-xs sm:text-sm">
                {t(
                  'यह मंदिर न केवल मालवा अंचल, अपितु सम्पूर्ण भारतवर्ष के प्रमुख शक्तिपीठों में गिना जाता है। यहाँ किया गया हवन एवं मंत्र जप साधक के जीवन के समस्त अन्यायपूर्ण विवादों, संकटों और शत्रुओं को शांत कर सत्य व धर्म की विजय सुनिश्चित करता है।',
                  'Renowned across India as a premier Shakti Siddhapeeth, rituals and havan performed here are traditionally believed to dispel legal entanglements, enmities, and mental disturbances, establishing righteousness and lasting peace.'
                )}
              </p>
            </div>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {keyFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-temple-maroon/60 border border-pitambara-500/25 hover:border-pitambara-400/50 transition-all flex items-start space-x-3"
                >
                  <div className="p-2 rounded-lg bg-pitambara-500/10 shrink-0 mt-0.5">
                    {feat.icon}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-serif font-bold text-pitambara-200 mb-1">
                      {t(feat.titleHi, feat.titleEn)}
                    </h4>
                    <p className="text-[11px] text-pitambara-200/75 leading-snug">
                      {t(feat.descHi, feat.descEn)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about-temple"
                className="inline-flex items-center space-x-2 text-xs sm:text-sm font-serif font-semibold text-pitambara-300 hover:text-pitambara-100 transition-colors"
              >
                <span>{t('मंदिर का संपूर्ण इतिहास व मान्यताएं पढ़ें', 'Read Complete Temple History & Traditions')}</span>
                <ArrowRight className="w-4 h-4 text-pitambara-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
