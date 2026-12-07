import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import { getPublicArticles } from '@/lib/dataAccess';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'धार्मिक ज्ञान केंद्र | माँ बगलामुखी एवं वैदिक उपासना की जानकारी',
  description:
    'माँ बगलामुखी कौन हैं, दस महाविद्या में स्थान, नलखेड़ा मंदिर का महत्व, हवन विधि, पीले रंग का महत्व और पूजा तैयारी संबंधी प्रामाणिक लेख।',
};

export default async function KnowledgeCenterPage() {
  const articles = await getPublicArticles(true);

  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <SectionHeading
          badge="धार्मिक ज्ञान केंद्र • Knowledge Center"
          title="माँ बगलामुखी उपासना एवं धार्मिक जानकारी"
          subtitle="भक्तों के मार्गदर्शन हेतु माँ बगलामुखी, नलखेड़ा सिद्धपीठ, हवन, मंत्र जाप और पूजन नियमों पर प्रामाणिक लेख।"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map(
            (art: {
              slug: string;
              titleHi: string;
              titleEn: string;
              excerptHi: string;
              image: string;
              tags?: string[];
            }) => (
              <Link
                key={art.slug}
                href={`/knowledge-center/${art.slug}`}
                className="group rounded-3xl bg-temple-maroon/65 border border-pitambara-500/30 hover:border-pitambara-400/70 overflow-hidden shadow-sanctum flex flex-col transition-all"
              >
                <div className="relative h-48 w-full bg-temple-darkBg">
                  <Image
                    src={art.image || '/images/mata-rani-hero.png'}
                    alt={art.titleHi}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-temple-maroon via-transparent to-transparent" />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <span className="text-[11px] text-pitambara-400 font-semibold block">
                      {art.titleEn}
                    </span>
                    <h2 className="text-lg font-serif font-bold text-pitambara-100 group-hover:text-pitambara-300 transition-colors">
                      {art.titleHi}
                    </h2>
                    <p className="text-xs text-pitambara-200/80 leading-relaxed line-clamp-3">
                      {art.excerptHi}
                    </p>
                  </div>

                  <span className="inline-flex items-center space-x-1.5 text-xs font-serif font-bold text-pitambara-300 pt-2">
                    <BookOpen className="w-4 h-4 text-pitambara-400" />
                    <span>पूरा लेख पढ़ें</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            )
          )}
        </div>

        <div className="p-8 rounded-3xl bg-temple-maroon/75 border border-pitambara-400/40 text-center space-y-4">
          <h3 className="text-xl font-serif font-bold text-pitambara-100">
            पूजा या हवन संबंधी मार्गदर्शन चाहिए?
          </h3>
          <p className="text-xs sm:text-sm text-pitambara-200/85 max-w-xl mx-auto">
            नलखेड़ा मंदिर या अपने घर पर माँ बगलामुखी पूजा, हवन अथवा मंत्र जाप की जानकारी के लिए पंडित अविनाश बैरागी जी को enquiry भेजें।
          </p>
          <Link
            href="/havan-booking"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-full font-serif font-bold text-xs text-temple-maroon bg-gradient-to-r from-pitambara-300 to-pitambara-500 hover:to-pitambara-400 shadow-divine-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>हवन एवं पूजन बुक करें</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
