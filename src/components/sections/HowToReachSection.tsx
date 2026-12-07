'use client';

import React from 'react';
import { Plane, Train, Car, MapPin, Navigation, Phone, ExternalLink } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { TEMPLE_DATA } from '@/lib/templeData';

export const HowToReachSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-temple-sanctum relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('यात्रा मार्गदर्शन', 'Temple Visit Guide')}
          title={t('नलखेड़ा मंदिर कैसे पहुंचे?', 'How to Reach Nalkheda Temple')}
          subtitle={t(
            'इंदौर, उज्जैन, भोपाल व कोटा से माँ बगलामुखी सिद्धपीठ नलखेड़ा के लिए सुगम सड़क व रेल संपर्क मार्ग।',
            'Smooth travel connectivity to Shri Maa Baglamukhi Siddhapeeth from major transport hubs.'
          )}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Connectivity Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            {/* Address Banner */}
            <div className="p-5 rounded-2xl bg-temple-maroon/80 border border-pitambara-500/40 shadow-sm flex items-start space-x-3.5">
              <MapPin className="w-5 h-5 text-pitambara-400 shrink-0 mt-1" />
              <div>
                <h4 className="text-xs font-serif font-bold text-pitambara-400 uppercase tracking-wider mb-1">
                  {t('मंदिर का पावन पता (Temple Address):', 'Temple Address:')}
                </h4>
                <p className="text-xs sm:text-sm font-serif font-bold text-pitambara-100">
                  {t(TEMPLE_DATA.howToReach.addressHi, TEMPLE_DATA.howToReach.addressEn)}
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  <a
                    href={TEMPLE_DATA.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-semibold text-temple-maroon bg-pitambara-400 hover:bg-pitambara-300 px-3 py-1.5 rounded-full transition-all"
                  >
                    <Navigation className="w-3.5 h-3.5 mr-1" />
                    <span>{t('गूगल मैप्स पर मार्ग देखें', 'Get Directions')}</span>
                  </a>
                  <a
                    href={`tel:${TEMPLE_DATA.phone}`}
                    className="inline-flex items-center text-xs font-semibold text-pitambara-200 bg-temple-darkBg hover:bg-black/60 px-3 py-1.5 rounded-full border border-pitambara-500/30 transition-all"
                  >
                    <Phone className="w-3 h-3 mr-1 text-pitambara-400" />
                    <span>{t('हेल्पलाइन', 'Helpline')}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Travel Options Grid */}
            <div className="space-y-4">
              {/* 1. By Air */}
              <div className="p-4 rounded-xl bg-black/25 border border-pitambara-500/20">
                <div className="flex items-center space-x-2 text-pitambara-300 text-xs sm:text-sm font-serif font-bold mb-2">
                  <Plane className="w-4 h-4 text-pitambara-400" />
                  <span>{t('वायु मार्ग द्वारा (By Air)', 'By Air')}</span>
                </div>
                <div className="space-y-2 text-xs text-pitambara-200/80 pl-6">
                  {TEMPLE_DATA.howToReach.airports.map((ap, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:justify-between">
                      <span className="font-semibold text-pitambara-200">{t(ap.nameHi, ap.nameEn)}:</span>
                      <span className="text-pitambara-400">{t(ap.distanceHi, ap.distanceEn)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. By Train */}
              <div className="p-4 rounded-xl bg-black/25 border border-pitambara-500/20">
                <div className="flex items-center space-x-2 text-pitambara-300 text-xs sm:text-sm font-serif font-bold mb-2">
                  <Train className="w-4 h-4 text-pitambara-400" />
                  <span>{t('रेल मार्ग द्वारा (By Train)', 'By Train')}</span>
                </div>
                <div className="space-y-2 text-xs text-pitambara-200/80 pl-6">
                  {TEMPLE_DATA.howToReach.railways.map((rw, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:justify-between">
                      <span className="font-semibold text-pitambara-200">{t(rw.nameHi, rw.nameEn)}:</span>
                      <span className="text-pitambara-400">{t(rw.distanceHi, rw.distanceEn)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. By Road */}
              <div className="p-4 rounded-xl bg-black/25 border border-pitambara-500/20">
                <div className="flex items-center space-x-2 text-pitambara-300 text-xs sm:text-sm font-serif font-bold mb-2">
                  <Car className="w-4 h-4 text-pitambara-400" />
                  <span>{t('सड़क मार्ग द्वारा (By Road)', 'By Road')}</span>
                </div>
                <p className="text-xs text-pitambara-200/80 pl-6 leading-relaxed">
                  {t(TEMPLE_DATA.howToReach.roadways.descHi, TEMPLE_DATA.howToReach.roadways.descEn)}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Google Maps Embed (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden border-2 border-pitambara-400/50 shadow-sanctum bg-temple-maroon">
              <iframe
                title="Maa Baglamukhi Temple Nalkheda Location"
                src={TEMPLE_DATA.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter saturate-150 contrast-105"
              />
              <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-temple-maroon/90 backdrop-blur-md border border-pitambara-500/40 text-center">
                <a
                  href={TEMPLE_DATA.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-serif font-bold text-pitambara-300 hover:text-pitambara-100 flex items-center justify-center space-x-1"
                >
                  <span>{t('पूर्ण स्क्रीन में गूगल मैप्स खोलें', 'Open in Google Maps App')}</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
