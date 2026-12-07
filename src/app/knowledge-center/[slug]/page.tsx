import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Sparkles, BookOpen } from 'lucide-react';
import { getPublicArticleBySlug, getPublicArticles, getPublicServices } from '@/lib/dataAccess';
import { getBreadcrumbSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = await getPublicArticleBySlug(params.slug);
  if (!article) return { title: 'लेख उपलब्ध नहीं है' };
  return {
    title: article.seoTitle || article.titleHi,
    description: article.seoDescription || article.excerptHi,
    alternates: { canonical: `/knowledge-center/${article.slug}` },
  };
}

export default async function KnowledgeArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const [article, allArticles, allServices] = await Promise.all([
    getPublicArticleBySlug(params.slug),
    getPublicArticles(true),
    getPublicServices(true),
  ]);

  if (!article) {
    notFound();
  }

  const relatedServices = allServices.filter((s: { slug: string }) =>
    (article.relatedServiceSlugs || []).includes(s.slug)
  );
  const relatedArticles = allArticles
    .filter((a: { slug: string }) => a.slug !== article.slug)
    .slice(0, 3);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'धार्मिक जानकारी', url: '/knowledge-center' },
    { name: article.titleHi, url: `/knowledge-center/${article.slug}` },
  ]);

  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <Link
          href="/knowledge-center"
          className="inline-flex items-center space-x-2 text-xs text-pitambara-300 hover:text-pitambara-100"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>धार्मिक ज्ञान केंद्र पर वापस जाएं</span>
        </Link>

        <header className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-pitambara-400">
            ॥ धार्मिक ज्ञान केंद्र • Maa Baglamukhi Knowledge Center ॥
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-extrabold text-pitambara-100 leading-tight">
            {article.titleHi}
          </h1>
          <p className="text-sm text-pitambara-300 font-serif">{article.titleEn}</p>
        </header>

        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-pitambara-400/40 bg-temple-darkBg shadow-sanctum">
          <Image
            src={article.image || '/images/mata-rani-hero.png'}
            alt={article.titleHi}
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-temple-maroon/65 border border-pitambara-500/30 space-y-6">
          <div className="text-sm sm:text-base text-pitambara-100/95 leading-relaxed whitespace-pre-line font-sans">
            {article.contentHi}
          </div>

          {article.contentEn && (
            <div className="pt-6 border-t border-pitambara-500/20 text-xs sm:text-sm text-pitambara-200/80 leading-relaxed whitespace-pre-line">
              {article.contentEn}
            </div>
          )}
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <div className="p-6 rounded-3xl bg-temple-maroon/50 border border-pitambara-500/30 space-y-4">
            <h2 className="text-lg font-serif font-bold text-pitambara-200">
              संबंधित पूजा एवं हवन सेवाएं
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedServices.map((svc: { slug: string; titleHi: string; subtitleHi: string }) => (
                <Link
                  key={svc.slug}
                  href={`/puja-havan/${svc.slug}`}
                  className="p-4 rounded-2xl bg-temple-darkBg/70 border border-pitambara-500/25 hover:border-pitambara-400 transition-all flex items-center justify-between"
                >
                  <div>
                    <h3 className="text-sm font-serif font-bold text-pitambara-100">
                      {svc.titleHi}
                    </h3>
                    <p className="text-[11px] text-pitambara-200/75 mt-0.5">{svc.subtitleHi}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-pitambara-400 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Enquiry CTA */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-temple-maroon to-temple-darkBg border border-pitambara-400/50 text-center space-y-4">
          <h3 className="text-lg sm:text-xl font-serif font-bold text-pitambara-100">
            क्या आप माँ बगलामुखी पूजा या हवन की enquiry भेजना चाहते हैं?
          </h3>
          <Link
            href="/havan-booking"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full font-serif font-bold text-xs text-temple-maroon bg-gradient-to-r from-pitambara-300 to-pitambara-500 hover:to-pitambara-400 shadow-divine-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>हवन एवं पूजन बुक करें</span>
          </Link>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="space-y-4 pt-4">
            <h2 className="text-lg font-serif font-bold text-pitambara-200">अन्य उपयोगी धार्मिक लेख</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedArticles.map((ra: { slug: string; titleHi: string }) => (
                <Link
                  key={ra.slug}
                  href={`/knowledge-center/${ra.slug}`}
                  className="p-4 rounded-2xl bg-temple-maroon/50 border border-pitambara-500/25 hover:border-pitambara-400 transition-all space-y-2"
                >
                  <BookOpen className="w-4 h-4 text-pitambara-400" />
                  <h3 className="text-sm font-serif font-bold text-pitambara-100">{ra.titleHi}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </main>
  );
}
