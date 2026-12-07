'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Calendar,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { DivineHeroCanvas } from '../3d/DivineHeroCanvas';
import { TEMPLE_DATA } from '@/lib/templeData';

interface HeroSlide {
  url: string;
  titleHi: string;
  titleEn: string;
}

const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    url: '/images/hero/darshan-1.jpg',
    titleHi: 'श्री माँ बगलामुखी पीताम्बरा स्वर्ण श्रृंगार दर्शन',
    titleEn: 'Shri Maa Baglamukhi Pitambara Golden Shringar',
  },
  {
    url: '/images/hero/darshan-2.jpg',
    titleHi: 'श्री माँ बगलामुखी दिव्य गुलाबी वस्त्र श्रृंगार',
    titleEn: 'Shri Maa Baglamukhi Divine Rose Vastra Shringar',
  },
  {
    url: '/images/hero/darshan-3.jpg',
    titleHi: 'श्री माँ बगलामुखी राजसी नील वस्त्र श्रृंगार',
    titleEn: 'Shri Maa Baglamukhi Royal Blue Vastra Shringar',
  },
  {
    url: '/images/hero/darshan-4.jpg',
    titleHi: 'श्री माँ बगलामुखी मंगल शक्ति श्रृंगार दर्शन',
    titleEn: 'Shri Maa Baglamukhi Auspicious Shakti Shringar',
  },
  {
    url: '/images/hero/darshan-5.jpg',
    titleHi: 'श्री माँ बगलामुखी मयूर नील वस्त्र दर्शन',
    titleEn: 'Shri Maa Baglamukhi Turquoise Vastra Darshan',
  },
  {
    url: '/images/hero/darshan-6.jpg',
    titleHi: 'श्री माँ बगलामुखी शुभ पीत वस्त्र श्रृंगार',
    titleEn: 'Shri Maa Baglamukhi Sacred Yellow Floral Shringar',
  },
];

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const [slides, setSlides] = useState<HeroSlide[]>(DEFAULT_HERO_SLIDES);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const [whatsappCfg, setWhatsappCfg] = useState({
    number: TEMPLE_DATA.whatsappNumber,
    template:
      'जय माँ बगलामुखी। मुझे नलखेड़ा मंदिर में पूजा / हवन कराने के संबंध में जानकारी एवं बुकिंग करनी है।',
  });

  useEffect(() => {
    fetch('/api/gallery')
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data?.items) || data.items.length === 0) return;
        const seen = new Set(DEFAULT_HERO_SLIDES.map((s) => s.url));
        const extraSlides: HeroSlide[] = [];
        for (const item of data.items) {
          if (
            item?.isAuthenticPhoto === true &&
            item?.mediaType === 'image' &&
            item?.url &&
            !seen.has(item.url)
          ) {
            seen.add(item.url);
            extraSlides.push({
              url: item.url,
              titleHi: item.titleHi || 'माँ बगलामुखी मंदिर दर्शन',
              titleEn: item.titleEn || item.titleHi || 'Maa Baglamukhi Temple',
            });
          }
        }
        if (extraSlides.length > 0) {
          setSlides([...DEFAULT_HERO_SLIDES, ...extraSlides]);
        }
      })
      .catch(() => {});

    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        if (data?.config) {
          const num = data.config.panditWhatsapp || data.config.whatsapp;
          setWhatsappCfg((prev) => ({
            number: num ? String(num).replace(/[^0-9]/g, '') : prev.number,
            template: data.config.whatsappGeneralTemplate || prev.template,
          }));
        }
      })
      .catch(() => {});
  }, []);

  const nextSlide = useCallback(() => {
    setIsTransitioning(true);
    setActiveIndex((prev) => (prev >= slides.length ? 1 : prev + 1));
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    if (activeIndex === 0) {
      setIsTransitioning(false);
      setActiveIndex(slides.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setActiveIndex(slides.length - 1);
        });
      });
      return;
    }
    setIsTransitioning(true);
    setActiveIndex((prev) => prev - 1);
  }, [activeIndex, slides.length]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = setInterval(nextSlide, 3800);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide, slides.length]);

  const handleTrackTransitionEnd = () => {
    if (activeIndex >= slides.length) {
      setIsTransitioning(false);
      setActiveIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null) {
      const delta = startX - endX;
      if (delta > 40) nextSlide();
      else if (delta < -40) prevSlide();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const extendedSlides = [...slides, slides[0]];
  const visibleDotIndex = activeIndex % slides.length;

  const whatsappUrl = `https://wa.me/${whatsappCfg.number}?text=${encodeURIComponent(
    whatsappCfg.template
  )}`;

  return (
    <section className="relative min-h-[calc(100svh-5.75rem)] lg:min-h-[630px] flex flex-col lg:flex-row lg:items-center overflow-hidden bg-temple-sanctum pt-5 pb-8 lg:py-10">
      {/* Subtle Top Sacred Border Accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-pitambara-400 to-transparent opacity-80 z-20" />

      {/* Left-Side Deep Sanctum Base Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-temple-darkBg via-temple-sanctum to-transparent z-[1]"
      />

      {/* Foreground Content: Headings, Copy, Buttons & Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full pointer-events-none">
        <div className="pointer-events-auto lg:max-w-[53%] xl:max-w-[52%] text-center lg:text-left space-y-5 lg:space-y-6">

          {/* Sacred Badges */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
          >
            <div className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-temple-maroon/90 border border-pitambara-500/50 text-pitambara-300 text-xs font-semibold shadow-divine-sm">
              <Sparkles className="w-3.5 h-3.5 text-pitambara-400 animate-spin-slow" />
              <span>॥ जय माँ बगलामुखी ॥</span>
            </div>

            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-pitambara-500/10 border border-pitambara-400/30 text-pitambara-200 text-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-pitambara-400" />
              <span>{t('महाभारत कालीन पावन सिद्धपीठ', 'Ancient Mahabharata Era Siddhapeeth')}</span>
            </div>
          </motion.div>

          {/* Main Sacred Heading */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="space-y-3"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.25rem] font-serif font-extrabold text-pitambara-100 tracking-tight leading-[1.24] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
              {t('श्री माँ बगलामुखी माता मंदिर', 'Shri Maa Baglamukhi Mata Temple')}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl font-serif text-pitambara-300 font-semibold tracking-wide leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
              {t('आस्था, शक्ति, साधना और भक्ति का पावन धाम।', TEMPLE_DATA.taglineEn)}
            </p>
          </motion.div>

          {/* Location & Sacred River Tag */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-xs sm:text-sm text-pitambara-200/90 flex flex-wrap items-center justify-center lg:justify-start gap-2 leading-relaxed font-sans"
          >
            <span className="w-2 h-2 rounded-full bg-pitambara-400" />
            <span>{t('नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश, भारत।', TEMPLE_DATA.locationEn)}</span>
            <span className="text-pitambara-500">•</span>
            <span className="text-pitambara-300 font-medium">{t(TEMPLE_DATA.river, 'Lakhundar Riverbank')}</span>
          </motion.div>

          {/* Sacred Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="text-xs sm:text-sm md:text-[15px] text-pitambara-100/90 max-w-xl mx-auto lg:mx-0 leading-[1.85] font-sans"
          >
            {t(
              'माँ बगलामुखी की उपासना, हवन, पूजन, मंत्र जाप एवं विशेष अनुष्ठान के लिए पंडित अविनाश बैरागी से संपर्क करें — नलखेड़ा मंदिर एवं घर पर धार्मिक सेवा हेतु ऑनलाइन enquiry उपलब्ध।',
              'Discover authentic temple guidance for Nalkheda Siddhapeeth and connect with Pandit Avinash Bairagi for Maa Baglamukhi Havan, Pujan, Mantra Jaap & Anushthan at the temple or your home.'
            )}
          </motion.p>

          {/* Action Buttons (CTAs) - Fully Visible Above the Fold */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2"
          >
            <Link
              href="/havan-booking"
              className="px-5 sm:px-6 py-3 rounded-full font-serif font-bold text-xs sm:text-sm tracking-wide text-temple-maroon bg-gradient-to-r from-pitambara-300 via-pitambara-400 to-pitambara-500 hover:from-pitambara-200 hover:to-pitambara-400 shadow-divine-md hover:shadow-divine-lg transition-all flex items-center space-x-2 border border-pitambara-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pitambara-200"
            >
              <Sparkles className="w-4 h-4 text-temple-maroon" />
              <span>{t('हवन एवं पूजन बुक करें', 'Book Havan & Pujan')}</span>
              <ArrowRight className="w-4 h-4 text-temple-maroon" />
            </Link>

            <Link
              href="/about-temple"
              className="px-5 py-3 rounded-full font-serif font-semibold text-xs sm:text-sm text-pitambara-200 bg-temple-maroon/85 hover:bg-temple-maroon border border-pitambara-400/50 hover:border-pitambara-300 transition-all flex items-center space-x-2 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pitambara-300"
            >
              <Calendar className="w-4 h-4 text-pitambara-400" />
              <span>{t('मंदिर के बारे में जानें', 'Explore About Temple')}</span>
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full font-sans text-xs sm:text-sm font-semibold text-emerald-300 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/45 hover:border-emerald-400/70 transition-all flex items-center space-x-2 shadow-sm backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-5 border-t border-pitambara-500/20 max-w-xl mx-auto lg:mx-0"
          >
            {TEMPLE_DATA.stats.map((stat, i) => (
              <div
                key={i}
                className="text-center lg:text-left bg-temple-darkBg/75 backdrop-blur-md px-3 py-2 rounded-xl border border-pitambara-500/25"
              >
                <div className="text-xs sm:text-[13px] font-bold font-serif text-pitambara-300 leading-snug">
                  {t(stat.valHi, stat.valEn)}
                </div>
                <div className="text-[10px] text-pitambara-200/75 mt-0.5">
                  {t(stat.labelHi, stat.labelEn)}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Full-Height Right-Side Darshan Showcase (Desktop Full-Bleed / Mobile Portrait) */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={t('माँ बगलामुखी पावन दर्शन स्लाइडर', 'Maa Baglamukhi Sacred Darshan Carousel')}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="group relative mt-6 mx-4 sm:mx-6 aspect-[4/5] max-h-[500px] rounded-2xl overflow-hidden lg:mt-0 lg:mx-0 lg:aspect-auto lg:max-h-none lg:rounded-none lg:absolute lg:inset-y-0 lg:right-0 lg:w-[50%] xl:w-[49%] z-0"
      >
        {/* Sliding Image Track (1 Full Image Visible at a Time, Infinite Loop) */}
        <div
          onTransitionEnd={handleTrackTransitionEnd}
          style={{
            transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
            transition: isTransitioning
              ? 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
          }}
          className="flex h-full w-full will-change-transform"
        >
          {extendedSlides.map((slide, idx) => (
            <div
              key={`${slide.url}-${idx}`}
              aria-hidden={idx === slides.length || undefined}
              className="relative h-full w-full shrink-0"
            >
              <Image
                src={slide.url}
                alt={idx === slides.length ? '' : t(slide.titleHi, slide.titleEn)}
                fill
                quality={95}
                priority={idx === 0 || idx === 1}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[center_22%]"
              />
            </div>
          ))}
        </div>

        {/* Desktop Left-Side Seamless Shadow Fade (Light -> Dark Sanctum on Left) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #1A0607 0%, rgba(26, 6, 7, 0.96) 13%, rgba(26, 6, 7, 0.76) 28%, rgba(26, 6, 7, 0.35) 45%, rgba(26, 6, 7, 0.08) 64%, rgba(26, 6, 7, 0) 84%)',
          }}
        />

        {/* Soft Top, Bottom & Right Edge Vignettes for Polished Sanctum Depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-temple-darkBg/80 via-temple-darkBg/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-temple-sanctum via-temple-sanctum/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-temple-sanctum/80 via-temple-sanctum/25 to-transparent"
        />

        {/* Minimal Slide Controls (Appear Gently on Hover / Focus) */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous Darshan"
          className="hidden lg:flex absolute left-[22%] top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-temple-darkBg/65 hover:bg-temple-maroon border border-pitambara-400/45 text-pitambara-200 items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity backdrop-blur-sm"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next Darshan"
          className="flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-temple-darkBg/65 hover:bg-temple-maroon border border-pitambara-400/45 text-pitambara-200 items-center justify-center opacity-70 lg:opacity-0 lg:group-hover:opacity-100 focus:opacity-100 transition-opacity backdrop-blur-sm"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Minimal Golden Dot Indicators */}
        <div
          className="absolute bottom-4 right-5 z-20 flex items-center gap-1.5"
          aria-label="Darshan slide indicators"
        >
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setIsTransitioning(true);
                setActiveIndex(idx);
              }}
              aria-label={`Darshan slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                visibleDotIndex === idx
                  ? 'w-5 bg-pitambara-300 shadow-divine-sm'
                  : 'w-1.5 bg-pitambara-200/45 hover:bg-pitambara-300/80'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 3D Divine Canvas (Subtle golden particles & drifting marigold petals) */}
      <div className="pointer-events-none absolute inset-0 z-[2] opacity-75">
        <DivineHeroCanvas />
      </div>
    </section>
  );
};
