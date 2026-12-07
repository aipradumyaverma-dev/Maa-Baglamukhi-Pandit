'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, ArrowRight } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { DEFAULT_ARTICLES } from '@/lib/defaultSeed';

interface ArticlePreview {
  slug: string;
  titleHi: string;
  titleEn: string;
  excerptHi: string;
  excerptEn: string;
  image: string;
}

export const KnowledgePreviewSection: React.FC = () => {
  const { t } = useLanguage();
  const [articles, setArticles] = useState<ArticlePreview[]>(DEFAULT_ARTICLES.slice(0, 6));

  useEffect(() => {
    fetch('/api/knowledge')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.articles) && data.articles.length > 0) {
          setArticles(data.articles.slice(0, 6));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-temple-sanctum via-temple-darkBg to-temple-sanctum relative overflow-hidden border-t border-pitambara-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('धार्मिक ज्ञान केंद्र', 'Religious Knowledge Center')}
          title={t('माँ बगलामुखी एवं वैदिक उपासना की जानकारी', 'Maa Baglamukhi Knowledge Center')}
          subtitle={t(
            'दस महाविद्या, पीताम्बरा महत्व, हवन विधि, पीले रंग का महत्व और पूजा तैयारी पर प्रामाणिक लेख।',
            'Educational articles on Maa Baglamukhi, Das Mahavidyas, Havan procedure, and spiritual preparation.'
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((art) => (
            <Link
              key={art.slug}
              href={`/knowledge-center/${art.slug}`}
              className="group rounded-3xl bg-temple-maroon/65 border border-pitambara-500/30 hover:border-pitambara-400/70 overflow-hidden shadow-sanctum flex flex-col transition-all"
            >
              <div className="relative h-44 w-full bg-temple-darkBg">
                <Image
                  src={art.image || '/images/mata-rani-hero.png'}
                  alt={t(art.titleHi, art.titleEn)}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-temple-maroon via-transparent to-transparent" />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-serif font-bold text-pitambara-100 group-hover:text-pitambara-300 transition-colors">
                    {t(art.titleHi, art.titleEn)}
                  </h3>
                  <p className="text-xs text-pitambara-200/80 leading-relaxed line-clamp-3">
                    {t(art.excerptHi, art.excerptEn)}
                  </p>
                </div>

                <span className="inline-flex items-center space-x-1.5 text-xs font-serif font-semibold text-pitambara-300">
                  <BookOpen className="w-3.5 h-3.5 text-pitambara-400" />
                  <span>{t('पूरा लेख पढ़ें', 'Read Article')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/knowledge-center"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full font-serif font-bold text-xs uppercase tracking-wider text-temple-maroon bg-gradient-to-r from-pitambara-300 via-pitambara-400 to-pitambara-500 hover:to-pitambara-400 shadow-divine-sm transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>{t('सभी 12+ धार्मिक लेख देखें', 'Explore All Knowledge Articles')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
