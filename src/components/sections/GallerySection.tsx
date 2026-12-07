'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn, PlayCircle, Info } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { DEFAULT_GALLERY_ITEMS } from '@/lib/defaultSeed';

export interface GalleryItemType {
  _id?: string;
  titleHi: string;
  titleEn: string;
  captionHi?: string;
  captionEn?: string;
  category: string;
  mediaType: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  isAuthenticPhoto?: boolean;
}

const CATEGORIES = [
  { id: 'all', hi: 'सभी', en: 'All' },
  { id: 'temple', hi: 'माँ बगलामुखी मंदिर', en: 'Temple' },
  { id: 'darshan', hi: 'माँ बगलामुखी दर्शन', en: 'Darshan' },
  { id: 'havan', hi: 'हवन समारोह', en: 'Havan' },
  { id: 'pujan', hi: 'विशेष पूजन', en: 'Special Pujan' },
  { id: 'anushthan', hi: 'धार्मिक अनुष्ठान', en: 'Anushthan' },
  { id: 'mantra', hi: 'मंत्र जाप', en: 'Mantra Jaap' },
  { id: 'pandit_programs', hi: 'पंडित जी कार्यक्रम', en: 'Pandit Ji Programs' },
  { id: 'other_programs', hi: 'अन्य कार्यक्रम', en: 'Other Programs' },
];

export const GallerySection: React.FC = () => {
  const { t } = useLanguage();
  const [items, setItems] = useState<GalleryItemType[]>(DEFAULT_GALLERY_ITEMS);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [activeItem, setActiveItem] = useState<GalleryItemType | null>(null);

  useEffect(() => {
    fetch('/api/gallery')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.items) && data.items.length > 0) {
          setItems(data.items);
        }
      })
      .catch(() => {});
  }, []);

  const filtered =
    activeTab === 'all' ? items : items.filter((item) => item.category === activeTab);

  return (
    <section className="py-20 bg-temple-sanctum relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('पावन चित्र एवं वीडियो वीथिका', 'Devotional Media Gallery')}
          title={t('मंदिर दर्शन एवं धार्मिक अनुष्ठान गैलरी', 'Temple & Religious Services Gallery')}
          subtitle={t(
            'माँ बगलामुखी मंदिर, दर्शन, हवन समारोह, विशेष पूजन एवं धार्मिक कार्यक्रमों की झलकियां।',
            'Visual glimpses of Maa Baglamukhi Temple, Darshan, Havan ceremonies, and devotional programs.'
          )}
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-serif font-semibold transition-all ${
                activeTab === cat.id
                  ? 'bg-pitambara-400 text-temple-maroon shadow-sm'
                  : 'bg-temple-maroon/60 text-pitambara-200 border border-pitambara-500/30 hover:border-pitambara-400/60'
              }`}
            >
              {t(cat.hi, cat.en)}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-12 rounded-3xl bg-temple-maroon/40 border border-pitambara-500/20 text-xs sm:text-sm text-pitambara-200/80">
            {t(
              'इस श्रेणी में अभी कोई मीडिया अपलोड नहीं किया गया है। एडमिन डैशबोर्ड से वास्तविक फोटो/वीडियो जोड़े जा सकते हैं।',
              'No media uploaded in this category yet. Authentic photos or videos can be added from the admin dashboard.'
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <div
                key={item._id || idx}
                onClick={() => setActiveItem(item)}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden bg-temple-maroon/50 border border-pitambara-500/30 hover:border-pitambara-400 transition-all shadow-sanctum cursor-pointer"
              >
                {item.mediaType === 'video' ? (
                  <div className="w-full h-full relative bg-temple-darkBg flex items-center justify-center">
                    <Image
                      src={item.thumbnailUrl || '/images/havan.png'}
                      alt={item.titleHi}
                      fill
                      className="object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
                    />
                    <PlayCircle className="w-14 h-14 text-pitambara-300 relative z-10 drop-shadow-lg" />
                  </div>
                ) : (
                  <Image
                    src={item.url}
                    alt={t(item.titleHi, item.titleEn)}
                    fill
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-temple-darkBg via-temple-darkBg/25 to-transparent opacity-85" />

                {item.isAuthenticPhoto === false && (
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/70 border border-pitambara-400/40 text-[10px] text-pitambara-200 flex items-center space-x-1">
                    <Info className="w-3 h-3 text-pitambara-400" />
                    <span>{t('भक्तिमय कलाकृति', 'Devotional Artwork')}</span>
                  </span>
                )}

                <div className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-pitambara-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] text-pitambara-400 font-bold uppercase tracking-wider block">
                    {t(
                      CATEGORIES.find((c) => c.id === item.category)?.hi || item.category,
                      CATEGORIES.find((c) => c.id === item.category)?.en || item.category
                    )}
                  </span>
                  <h4 className="text-sm sm:text-base font-serif font-bold text-pitambara-100 mt-0.5">
                    {t(item.titleHi, item.titleEn)}
                  </h4>
                  {(item.captionHi || item.captionEn) && (
                    <p className="text-[11px] text-pitambara-200/75 line-clamp-1 mt-0.5">
                      {t(item.captionHi || '', item.captionEn || '')}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-temple-sanctum border-2 border-pitambara-400 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-pitambara-300 hover:text-white"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {activeItem.mediaType === 'video' ? (
              <div className="aspect-video w-full bg-black flex items-center justify-center">
                {activeItem.url.includes('youtube.com') || activeItem.url.includes('youtu.be') ? (
                  <iframe
                    src={activeItem.url
                      .replace('watch?v=', 'embed/')
                      .replace('youtu.be/', 'www.youtube.com/embed/')}
                    title={activeItem.titleHi}
                    className="w-full h-full"
                    allowFullScreen
                  />
                ) : (
                  <video src={activeItem.url} controls className="w-full h-full" />
                )}
              </div>
            ) : (
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={activeItem.url}
                  alt={t(activeItem.titleHi, activeItem.titleEn)}
                  fill
                  className="object-contain"
                />
              </div>
            )}

            <div className="p-5 bg-temple-maroon/95 border-t border-pitambara-500/30">
              <h3 className="text-base sm:text-lg font-serif font-bold text-pitambara-100">
                {t(activeItem.titleHi, activeItem.titleEn)}
              </h3>
              {(activeItem.captionHi || activeItem.captionEn) && (
                <p className="text-xs text-pitambara-200/80 mt-1">
                  {t(activeItem.captionHi || '', activeItem.captionEn || '')}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
