'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, MessageCircle, Menu, X, MapPin, Sparkles } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { InteractiveBell } from '../3d/InteractiveBell';
import { TEMPLE_DATA } from '@/lib/templeData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const [contactCfg, setContactCfg] = useState({
    phone: TEMPLE_DATA.phone,
    whatsapp: TEMPLE_DATA.whatsappNumber,
    template:
      'जय माँ बगलामुखी। मुझे माँ बगलामुखी पूजा/हवन की प्रक्रिया, उपलब्ध तारीख और बुकिंग की जानकारी चाहिए।',
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);

    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        if (data?.config) {
          setContactCfg({
            phone: data.config.panditPhone || data.config.phone || TEMPLE_DATA.phone,
            whatsapp: String(
              data.config.panditWhatsapp || data.config.whatsapp || TEMPLE_DATA.whatsappNumber
            ).replace(/[^0-9]/g, ''),
            template:
              data.config.whatsappGeneralTemplate ||
              'जय माँ बगलामुखी। मुझे माँ बगलामुखी पूजा/हवन की प्रक्रिया, उपलब्ध तारीख और बुकिंग की जानकारी चाहिए।',
          });
        }
      })
      .catch(() => { });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', labelHi: 'Home', labelEn: 'Home' },
    { href: '/about-temple', labelHi: 'मंदिर के बारे में', labelEn: 'About Temple' },
    { href: '/maa-baglamukhi', labelHi: 'माँ बगलामुखी का महत्व', labelEn: 'Maa Baglamukhi' },
    { href: '/pandit-ji', labelHi: 'पंडित जी', labelEn: 'Pandit Ji' },
    { href: '/puja-havan', labelHi: 'पूजा एवं हवन', labelEn: 'Puja & Havan' },
    { href: '/vishesh-anushthan', labelHi: 'विशेष अनुष्ठान', labelEn: 'Special Anushthan' },
    { href: '/havan-booking', labelHi: 'हवन बुकिंग', labelEn: 'Havan Booking' },
    { href: '/knowledge-center', labelHi: 'धार्मिक जानकारी', labelEn: 'Knowledge' },
    { href: '/gallery', labelHi: 'गैलरी', labelEn: 'Gallery' },
    { href: '/faq', labelHi: 'FAQ', labelEn: 'FAQ' },
    { href: '/contact', labelHi: 'संपर्क करें', labelEn: 'Contact' },
  ];

  const whatsappUrl = `https://wa.me/${contactCfg.whatsapp}?text=${encodeURIComponent(
    contactCfg.template
  )}`;

  return (
    <>
      {/* Top Sacred Announcement Bar */}
      <div className="bg-temple-maroon border-b border-pitambara-500/30 text-pitambara-100 text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-5">
            <span className="flex items-center text-pitambara-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse mr-2" />
              {t('गर्भगृह दर्शन: प्रातः 5:30 से रात्रि 10:00 तक', 'Sanctum Darshan: 5:30 AM - 10:00 PM')}
            </span>
            <span className="flex items-center text-pitambara-200/80">
              <MapPin className="w-3.5 h-3.5 mr-1 text-pitambara-400" />
              {t('नलखेड़ा, जिला आगर मालवा (म.प्र.)', 'Nalkheda, Agar Malwa (M.P.)')}
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href={`tel:${contactCfg.phone}`}
              className="flex items-center text-pitambara-200 hover:text-pitambara-400 transition-colors"
            >
              <Phone className="w-3 h-3 mr-1 text-pitambara-400" />
              <span>{contactCfg.phone}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-3 h-3 mr-1" />
              <span>WhatsApp</span>
            </a>
            <button
              onClick={toggleLang}
              className="px-2.5 py-0.5 rounded border border-pitambara-400/50 text-pitambara-300 hover:bg-pitambara-500/20 transition-all font-medium"
            >
              {lang === 'hi' ? 'English' : 'हिन्दी'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
            ? 'bg-temple-darkBg/95 backdrop-blur-md shadow-sanctum border-b border-pitambara-500/40 py-2'
            : 'bg-gradient-to-b from-temple-darkBg via-temple-maroon/95 to-temple-darkBg/85 py-3'
          }`}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center space-x-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pitambara-600 via-pitambara-400 to-pitambara-200 p-0.5 shadow-divine-sm group-hover:shadow-divine-md transition-all">
              <div className="w-full h-full rounded-full bg-temple-maroon flex items-center justify-center text-pitambara-300 font-bold text-base font-serif">
                ॐ
              </div>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[10px] tracking-widest text-pitambara-400 font-semibold uppercase">
                ॥ जय माँ बगलामुखी ॥
              </span>
              <span className="text-sm sm:text-base font-bold text-pitambara-100 font-serif group-hover:text-pitambara-300 transition-colors">
                {t('माँ बगलामुखी पंडित जी', 'Maa Baglamukhi Temple & Pandit Ji')}
              </span>
              <span className="text-[10px] text-pitambara-200/70 font-sans">
                {t('नलखेड़ा • जिला आगर मालवा (म.प्र.)', 'Nalkheda • Agar Malwa (M.P.)')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center flex-wrap justify-center gap-0.5">
            {navLinks.map((item) => {
              const active =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2 py-1.5 rounded-md text-[12px] font-medium whitespace-nowrap transition-all ${active
                      ? 'text-pitambara-300 bg-pitambara-500/15 border-b-2 border-pitambara-400'
                      : 'text-pitambara-100/90 hover:text-pitambara-300 hover:bg-white/5'
                    }`}
                >
                  {t(item.labelHi, item.labelEn)}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons & Prominent Booking CTA */}
          <div className="hidden sm:flex items-center space-x-2.5 shrink-0">
            <InteractiveBell size="sm" />

            <Link
              href="/havan-booking"
              className="relative group px-3.5 py-2 rounded-full font-serif text-xs font-bold tracking-wide text-temple-maroon bg-gradient-to-r from-pitambara-300 via-pitambara-400 to-pitambara-500 hover:from-pitambara-200 hover:to-pitambara-400 shadow-divine-sm hover:shadow-divine-md transition-all flex items-center space-x-1.5 border border-pitambara-200 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-temple-maroon" />
              <span>{t('हवन एवं पूजन बुक करें', 'Book Havan & Puja')}</span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-pitambara-200 hover:text-pitambara-400 hover:bg-white/5 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Small Mobile Menu Toggle & Bell */}
          <div className="flex items-center space-x-2 sm:hidden">
            <InteractiveBell size="sm" />
            <button
              onClick={toggleLang}
              className="text-xs px-2 py-1 rounded border border-pitambara-400/40 text-pitambara-200"
            >
              {lang === 'hi' ? 'EN' : 'हिन्दी'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-pitambara-200 hover:text-pitambara-400 hover:bg-white/5 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Tablet/Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-temple-darkBg/98 border-b border-pitambara-500/40 px-4 pt-3 pb-6 space-y-1.5 animate-fadeIn shadow-2xl backdrop-blur-xl max-h-[82vh] overflow-y-auto">
            <div className="text-center py-2 border-b border-pitambara-500/20 text-xs text-pitambara-300">
              ॥ जय माँ बगलामुखी ॥
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
              {navLinks.map((item) => {
                const active =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${active
                        ? 'bg-pitambara-500/20 text-pitambara-300 font-semibold border-l-4 border-pitambara-400'
                        : 'text-pitambara-100/90 hover:bg-white/5 hover:text-pitambara-300'
                      }`}
                  >
                    {t(item.labelHi, item.labelEn)}
                  </Link>
                );
              })}
            </div>

            <div className="pt-4 flex flex-col space-y-2.5">
              <Link
                href="/havan-booking"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-pitambara-400 to-pitambara-600 text-temple-maroon font-serif font-bold text-sm shadow-divine-sm"
              >
                🙏 {t('हवन एवं पूजन बुक करें', 'Book Havan & Puja')}
              </Link>
              <div className="flex items-center justify-around pt-2 text-xs text-pitambara-300">
                <a href={`tel:${contactCfg.phone}`} className="flex items-center">
                  <Phone className="w-3.5 h-3.5 mr-1" /> {contactCfg.phone}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-emerald-400"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
