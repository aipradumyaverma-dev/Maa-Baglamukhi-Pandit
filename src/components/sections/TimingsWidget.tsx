'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Clock, Sun, Moon, Sparkles, AlertCircle, Calendar } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { TEMPLE_DATA } from '@/lib/templeData';

export const TimingsWidget: React.FC = () => {
  const { t } = useLanguage();
  const [currentHour, setCurrentHour] = useState<number>(10);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentHour(now.getHours() + now.getMinutes() / 60);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Darshan logic: Open 5:30 to 12:30 and 13:30 to 22:00
  const isDarshanOpen =
    (currentHour >= 5.5 && currentHour < 12.5) || (currentHour >= 13.5 && currentHour < 22);

  return (
    <section className="py-16 md:py-20 bg-temple-sanctum relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('दैनिक दर्शन एवं आरती', 'Daily Aarti & Darshan')}
          title={t('मंदिर के पावन दर्शन एवं आरती समय', 'Temple Darshan & Aarti Schedule')}
          subtitle={t(
            'नलखेड़ा स्थित माँ बगलामुखी मंदिर में प्रतिदिन नियमित वैदिक विधान से आरती एवं भोग सम्पन्न होता है।',
            'Authentic daily aarti, abhishek, and bhog schedule at Shri Maa Baglamukhi Temple, Nalkheda.'
          )}
        />

        {/* Live Status Banner */}
        <div className="max-w-3xl mx-auto mb-10 p-4 rounded-2xl bg-temple-maroon/80 border border-pitambara-500/40 shadow-divine-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-center sm:text-left">
            <span className="relative flex h-3.5 w-3.5 shrink-0">
              {isDarshanOpen ? (
                <>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                </>
              ) : (
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500"></span>
              )}
            </span>
            <div>
              <p className="text-sm font-serif font-bold text-pitambara-200">
                {isDarshanOpen
                  ? t('वर्तमान स्थिति: गर्भगृह दर्शन खुला है', 'Current Status: Sanctum Darshan is Open')
                  : t('वर्तमान स्थिति: मंदिर भोग/विश्राम समय', 'Current Status: Temple Bhog / Recess Period')}
              </p>
              <p className="text-xs text-pitambara-200/70">
                {t('प्रातः 5:30 से रात्रि 10:00 तक (दोपहर 12:30 से 1:30 कपाट विश्राम छोड़कर)', '5:30 AM to 10:00 PM (except noon recess 12:30 PM - 1:30 PM)')}
              </p>
            </div>
          </div>

          <Link
            href="/puja-havan"
            className="px-4 py-2 rounded-xl text-xs font-serif font-bold text-temple-maroon bg-gradient-to-r from-pitambara-300 to-pitambara-500 hover:to-pitambara-400 shadow transition-all shrink-0"
          >
            {t('हवन समय बुक करें', 'Book Havan Slot')}
          </Link>
        </div>

        {/* Timings Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEMPLE_DATA.timings.map((item, idx) => {
            const isAarti = item.type === 'aarti';
            return (
              <div
                key={idx}
                className={`p-5 rounded-2xl border transition-all hover:translate-y-[-2px] relative overflow-hidden ${
                  isAarti
                    ? 'bg-gradient-to-br from-temple-maroon/90 to-temple-darkBg border-pitambara-400/50 shadow-divine-sm'
                    : 'bg-temple-darkBg/80 border-pitambara-500/20'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {idx < 2 ? (
                      <Sun className="w-5 h-5 text-pitambara-400" />
                    ) : idx >= 4 ? (
                      <Moon className="w-5 h-5 text-pitambara-300" />
                    ) : (
                      <Clock className="w-5 h-5 text-pitambara-400" />
                    )}
                    <span className="text-xs font-semibold uppercase tracking-wider text-pitambara-400">
                      {isAarti ? t('आरती', 'Aarti') : t('दर्शन / भोग', 'Darshan / Bhog')}
                    </span>
                  </div>

                  <span className="px-3 py-1 rounded-full text-xs font-bold font-serif bg-pitambara-500/20 text-pitambara-200 border border-pitambara-400/30">
                    {item.time}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-serif font-bold text-pitambara-100 mb-1">
                  {t(item.nameHi, item.nameEn)}
                </h3>

                <p className="text-xs text-pitambara-200/80 leading-relaxed font-sans">
                  {t(item.descriptionHi, item.descriptionEn)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Note on festivals */}
        <div className="mt-8 text-center text-xs text-pitambara-300/80 flex items-center justify-center space-x-2">
          <AlertCircle className="w-4 h-4 text-pitambara-400 shrink-0" />
          <span>
            {t(
              'विशेष सूचना: नवरात्रि, बगलामुखी जयंती एवं प्रमुख पर्वों पर समय में परिवर्तन संभव है।',
              'Special Note: Timings may vary during Navratri, Baglamukhi Jayanti, and special festive occasions.'
            )}
          </span>
        </div>
      </div>
    </section>
  );
};
