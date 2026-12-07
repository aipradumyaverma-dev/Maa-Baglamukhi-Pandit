'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, MessageCircle, Sparkles, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { DEFAULT_PANDIT_PROFILE } from '@/lib/defaultSeed';
import { TEMPLE_DATA } from '@/lib/templeData';

export const PanditPreviewSection: React.FC = () => {
  const { t } = useLanguage();
  const [profile, setProfile] = useState(DEFAULT_PANDIT_PROFILE);
  const [contact, setContact] = useState({
    phone: TEMPLE_DATA.phone,
    whatsapp: TEMPLE_DATA.whatsappNumber,
  });

  useEffect(() => {
    fetch('/api/pandit-profile')
      .then((res) => res.json())
      .then((data) => {
        if (data?.profile) setProfile(data.profile);
      })
      .catch(() => { });

    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        if (data?.config) {
          setContact({
            phone: data.config.panditPhone || data.config.phone || TEMPLE_DATA.phone,
            whatsapp: String(
              data.config.panditWhatsapp || data.config.whatsapp || TEMPLE_DATA.whatsappNumber
            ).replace(/[^0-9]/g, ''),
          });
        }
      })
      .catch(() => { });
  }, []);

  const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    'जय माँ बगलामुखी। पंडित अविनाश बैरागी जी, मुझे माँ बगलामुखी पूजा/हवन की जानकारी और उपलब्धता चाहिए।'
  )}`;

  return (
    <section className="py-20 bg-gradient-to-b from-temple-darkBg via-temple-sanctum to-temple-darkBg relative overflow-hidden border-t border-pitambara-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('धार्मिक सेवा एवं मार्गदर्शन', 'Pandit Ji Profile & Services')}
          title={t(profile.displayNameHi, profile.displayNameEn)}
          subtitle={t(profile.titleHi, profile.titleEn)}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-temple-maroon/60 border border-pitambara-500/35 rounded-3xl p-6 sm:p-10 shadow-sanctum">
          {/* Left: Portrait */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-full max-w-xs aspect-[4/5] rounded-3xl overflow-hidden border-2 border-pitambara-400/60 shadow-divine-md bg-temple-darkBg">
              <Image
                src={profile.photoUrl || '/images/pandit-placeholder.svg'}
                alt={t(profile.displayNameHi, profile.displayNameEn)}
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-4 text-center">
              <span className="text-xs font-serif font-bold text-pitambara-300 block">
                {t(profile.displayNameHi, profile.displayNameEn)}
              </span>
              <span className="text-[11px] text-pitambara-200/75 flex items-center justify-center mt-1">
                <MapPin className="w-3.5 h-3.5 mr-1 text-pitambara-400" />
                {t(profile.locationHi, profile.locationEn)}
              </span>
            </div>
          </div>

          {/* Right: Bio, Specializations, Service Locations & Actions */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-3 text-xs sm:text-sm md:text-base text-pitambara-100/90 leading-relaxed whitespace-pre-line font-sans">
              {t(profile.bioHi, profile.bioEn)}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-temple-darkBg/70 border border-pitambara-500/25 space-y-2">
                <h4 className="text-xs font-serif font-bold text-pitambara-300 uppercase tracking-wider">
                  {t('प्रमुख धार्मिक सेवाएं', 'Key Religious Services')}
                </h4>
                <ul className="space-y-1.5 text-xs text-pitambara-200/90">
                  {(t('hi', 'en') === 'hi'
                    ? profile.specializationsHi
                    : profile.specializationsEn
                  ).map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-pitambara-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-temple-darkBg/70 border border-pitambara-500/25 space-y-2">
                <h4 className="text-xs font-serif font-bold text-pitambara-300 uppercase tracking-wider">
                  {t('सेवा स्थान', 'Service Locations')}
                </h4>
                <ul className="space-y-1.5 text-xs text-pitambara-200/90">
                  {(t('hi', 'en') === 'hi'
                    ? profile.serviceLocationsHi
                    : profile.serviceLocationsEn
                  ).map((loc, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <MapPin className="w-3.5 h-3.5 text-pitambara-400 shrink-0 mt-0.5" />
                      <span>{loc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/30 border border-pitambara-500/20 text-[11px] text-pitambara-200/80 flex items-start space-x-2">
              <Info className="w-4 h-4 text-pitambara-400 shrink-0 mt-0.5" />
              <span>{t(profile.availabilityNoteHi, profile.availabilityNoteEn)}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/havan-booking"
                className="px-5 py-3 rounded-full font-serif font-bold text-xs text-temple-maroon bg-gradient-to-r from-pitambara-300 via-pitambara-400 to-pitambara-500 hover:to-pitambara-400 shadow-divine-sm flex items-center space-x-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('हवन / पूजा Enquiry भेजें', 'Send Booking Enquiry')}</span>
              </Link>

              <Link
                href="/pandit-ji"
                className="px-5 py-3 rounded-full font-serif font-semibold text-xs text-pitambara-200 bg-temple-darkBg/80 hover:bg-temple-darkBg border border-pitambara-400/50 flex items-center space-x-1.5"
              >
                <span>{t('पंडित जी का पूर्ण परिचय', 'View Full Profile')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-full text-xs font-semibold text-emerald-300 bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/40 flex items-center space-x-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`tel:${contact.phone}`}
                className="px-4 py-3 rounded-full text-xs font-semibold text-pitambara-200 bg-white/5 hover:bg-white/10 border border-pitambara-500/30 flex items-center space-x-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-pitambara-400" />
                <span>{t('कॉल करें', 'Call')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
