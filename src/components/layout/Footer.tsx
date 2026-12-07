'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { TEMPLE_DATA } from '@/lib/templeData';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const [cfg, setCfg] = useState({
    phone: TEMPLE_DATA.phone,
    whatsapp: TEMPLE_DATA.whatsappNumber,
    email: TEMPLE_DATA.email,
    facebook: '',
    instagram: '',
    youtube: '',
  });

  useEffect(() => {
    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        if (data?.config) {
          setCfg({
            phone: data.config.panditPhone || data.config.phone || TEMPLE_DATA.phone,
            whatsapp: String(
              data.config.panditWhatsapp || data.config.whatsapp || TEMPLE_DATA.whatsappNumber
            ).replace(/[^0-9]/g, ''),
            email: data.config.panditEmail || data.config.email || TEMPLE_DATA.email,
            facebook: data.config.socialMedia?.facebook || '',
            instagram: data.config.socialMedia?.instagram || '',
            youtube: data.config.socialMedia?.youtube || '',
          });
        }
      })
      .catch(() => { });
  }, []);

  const whatsappUrl = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(
    'जय माँ बगलामुखी। मुझे नलखेड़ा मंदिर एवं पूजा/हवन सेवा संबंधी जानकारी चाहिए।'
  )}`;

  return (
    <footer className="bg-temple-darkBg text-pitambara-100 border-t border-pitambara-500/30 pt-16 pb-28 md:pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-32 bg-pitambara-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand & Sacred Mantra */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pitambara-500 to-pitambara-300 p-0.5 shadow-divine-sm">
                <div className="w-full h-full rounded-full bg-temple-maroon flex items-center justify-center text-pitambara-300 font-bold text-lg font-serif">
                  ॐ
                </div>
              </div>
              <div>
                <span className="text-[10px] tracking-widest text-pitambara-400 font-semibold block uppercase">
                  ॥ जय माँ बगलामुखी ॥
                </span>
                <span className="text-base font-bold font-serif text-pitambara-200">
                  {t('माँ बगलामुखी पंडित जी', 'Maa Baglamukhi Temple & Pandit Ji')}
                </span>
              </div>
            </div>

            <p className="text-xs text-pitambara-200/80 leading-relaxed font-sans">
              {t(
                'नलखेड़ा स्थित श्री माँ बगलामुखी माता मंदिर की प्रामाणिक जानकारी तथा पंडित अविनाश बैरागी द्वारा हवन, पूजन, मंत्र जाप एवं अनुष्ठान सेवाएं।',
                'Authentic information on Shri Maa Baglamukhi Mata Temple, Nalkheda, alongside personal Puja, Havan, Mantra Jaap & Anushthan coordination by Pandit Avinash Bairagi.'
              )}
            </p>

            <div className="p-3 rounded-lg bg-temple-maroon/60 border border-pitambara-600/30 text-[11px] text-pitambara-300 font-serif leading-normal">
              {t(
                'सूचना: मंदिर से संबंधित जानकारी श्रद्धालुओं के मार्गदर्शन हेतु है, जबकि पूजा व होम-विजिट सेवाएँ पंडित अविनाश बैरागी द्वारा व्यक्तिगत समन्वय से आयोजित की जाती हैं।',
                'Note: Temple details are provided for devotee guidance; personal Puja & home-visit services are coordinated independently by Pandit Avinash Bairagi.'
              )}
            </div>
          </div>

          {/* Col 2: Temple Information Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-serif font-bold text-pitambara-300 uppercase tracking-wider border-b border-pitambara-500/20 pb-2">
              {t('मंदिर जानकारी', 'Temple Information')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('होम (Home)', 'Home')}
                </Link>
              </li>
              <li>
                <Link href="/about-temple" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('मंदिर के बारे में', 'About Temple')}
                </Link>
              </li>
              <li>
                <Link href="/maa-baglamukhi" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('माँ बगलामुखी का महत्व', 'Maa Baglamukhi Significance')}
                </Link>
              </li>
              <li>
                <Link href="/temple-timings" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('दर्शन एवं आरती समय', 'Darshan & Aarti Timings')}
                </Link>
              </li>
              <li>
                <Link href="/festivals" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('प्रमुख उत्सव व पर्व', 'Temple Festivals')}
                </Link>
              </li>
              <li>
                <Link href="/how-to-reach" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('मंदिर कैसे पहुंचें', 'How to Reach Nalkheda')}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('दर्शन एवं हवन गैलरी', 'Media Gallery')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Pandit Ji & Religious Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-serif font-bold text-pitambara-300 uppercase tracking-wider border-b border-pitambara-500/20 pb-2">
              {t('पंडित जी एवं पूजा सेवाएं', 'Pandit Ji & Services')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/pandit-ji" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('पंडित अविनाश बैरागी परिचय', 'Pandit Avinash Bairagi Profile')}
                </Link>
              </li>
              <li>
                <Link href="/puja-havan" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('पूजा एवं हवन सेवाएं', 'Puja & Havan Services')}
                </Link>
              </li>
              <li>
                <Link href="/vishesh-anushthan" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('विशेष अनुष्ठान एवं मंत्र जाप', 'Special Anushthan & Jaap')}
                </Link>
              </li>
              <li>
                <Link href="/havan-booking" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('हवन एवं पूजा बुकिंग Enquiry', 'Havan & Puja Booking')}
                </Link>
              </li>
              <li>
                <Link href="/knowledge-center" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('धार्मिक ज्ञान केंद्र', 'Religious Knowledge Center')}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('सामान्य प्रश्न (FAQ)', 'Frequently Asked Questions')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-pitambara-400 transition-colors flex items-center">
                  <span className="text-pitambara-500 mr-2">›</span> {t('संपर्क करें', 'Contact Us')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="space-y-3">
            <h4 className="text-sm font-serif font-bold text-pitambara-300 uppercase tracking-wider border-b border-pitambara-500/20 pb-2">
              {t('संपर्क एवं स्थान', 'Contact & Reach')}
            </h4>
            <div className="space-y-2.5 text-xs text-pitambara-200/90">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-pitambara-400 shrink-0 mt-0.5" />
                <span>{t(TEMPLE_DATA.locationHi, TEMPLE_DATA.locationEn)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-pitambara-400 shrink-0" />
                <a href={`tel:${cfg.phone}`} className="hover:text-pitambara-300">
                  {cfg.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300">
                  {t('WhatsApp पूछताछ सेवा', 'WhatsApp Enquiry')}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-pitambara-400 shrink-0" />
                <a href={`mailto:${cfg.email}`} className="hover:text-pitambara-300">
                  {cfg.email}
                </a>
              </div>
            </div>

            {(cfg.facebook || cfg.instagram || cfg.youtube) && (
              <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                {cfg.facebook && (
                  <a href={cfg.facebook} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-pitambara-200">
                    Facebook
                  </a>
                )}
                {cfg.instagram && (
                  <a href={cfg.instagram} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-pitambara-200">
                    Instagram
                  </a>
                )}
                {cfg.youtube && (
                  <a href={cfg.youtube} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-pitambara-200">
                    YouTube
                  </a>
                )}
              </div>
            )}

            <div className="pt-2">
              <a
                href={TEMPLE_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs text-pitambara-400 hover:text-pitambara-200 bg-temple-maroon/70 px-3 py-1.5 rounded border border-pitambara-500/30"
              >
                <span>{t('गूगल मैप्स पर देखें', 'View on Google Maps')}</span>
                <ExternalLink className="w-3 h-3 ml-1.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Reference Links & Admin */}
        <div className="border-t border-pitambara-500/20 pt-6 pb-4 text-xs text-pitambara-200/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold text-pitambara-400 flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> {t('मंदिर संदर्भ सूत्र:', 'Temple References:')}
            </span>
            <a
              href="https://agarmalwa.nic.in/en/tourist-place/baglukhi-mata-temple-nalkheda/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pitambara-300 underline"
            >
              Agar Malwa District Portal (NIC)
            </a>
            <span>•</span>
            <a
              href="https://nalkheda.in/temple-timings.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pitambara-300 underline"
            >
              Nalkheda Timings Guide
            </a>
            <span>•</span>
            <a
              href="https://mabaglamukhi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pitambara-300 underline"
            >
              Maa Baglamukhi Info
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/admin" className="text-pitambara-400/80 hover:text-pitambara-300">
              {t('एडमिन पोर्टल', 'Admin Portal')}
            </Link>
            <span>•</span>
            <span>© {new Date().getFullYear()} Nalkheda Devotional Platform</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
