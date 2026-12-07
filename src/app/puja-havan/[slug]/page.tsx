import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Clock,
  Shield,
  Sparkles,
  MessageCircle,
  MapPin,
  CheckCircle2,
  IndianRupee,
  ArrowLeft,
  ListOrdered,
  Package,
} from 'lucide-react';
import { getPublicServiceBySlug, getPublicTempleConfig } from '@/lib/dataAccess';
import { getBreadcrumbSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = await getPublicServiceBySlug(params.slug);
  if (!service) {
    return { title: 'सेवा उपलब्ध नहीं है' };
  }
  return {
    title: `${service.titleHi} (${service.titleEn})`,
    description: service.descriptionHi?.slice(0, 155),
    alternates: { canonical: `/puja-havan/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [service, config] = await Promise.all([
    getPublicServiceBySlug(params.slug),
    getPublicTempleConfig(),
  ]);

  if (!service) {
    notFound();
  }

  const whatsappNum = String(
    config?.panditWhatsapp || config?.whatsapp || '917470672478'
  ).replace(/[^0-9]/g, '');
  const template =
    config?.whatsappServiceTemplate ||
    'जय माँ बगलामुखी। मुझे {service} करवाना है। कृपया हवन/पूजा की प्रक्रिया, उपलब्ध तारीख और बुकिंग की जानकारी दें।';
  const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(
    template.replace('{service}', service.titleHi)
  )}`;

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'पूजा एवं हवन', url: '/puja-havan' },
    { name: service.titleHi, url: `/puja-havan/${service.slug}` },
  ]);

  const locationLabels: Record<string, string> = {
    temple: 'माँ बगलामुखी मंदिर, नलखेड़ा',
    home: 'भक्त का अपना घर (होम विजिट)',
    other: 'अन्य शहर / स्थान (पंडित जी की सहमति अनुसार)',
  };

  const priceDisplay = (() => {
    const p = service.pricing;
    if (!p?.showPrice || p.pricingType === 'contact') {
      return 'दक्षिणा / शुल्क हेतु संपर्क करें (Contact for Price)';
    }
    if (p.pricingType === 'fixed' && p.basePrice > 0) {
      return `₹${Number(p.basePrice).toLocaleString('en-IN')}`;
    }
    if (p.pricingType === 'starting' && p.startingPrice > 0) {
      return `₹${Number(p.startingPrice).toLocaleString('en-IN')} से प्रारंभ`;
    }
    return 'दक्षिणा / शुल्क हेतु संपर्क करें';
  })();

  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Back link */}
        <Link
          href="/puja-havan"
          className="inline-flex items-center space-x-2 text-xs text-pitambara-300 hover:text-pitambara-100"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>सभी पूजा एवं हवन सेवाओं पर वापस जाएं</span>
        </Link>

        {/* Hero Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-temple-maroon/70 border border-pitambara-500/35 rounded-3xl p-6 sm:p-8 shadow-sanctum items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-pitambara-400/50 bg-temple-darkBg">
              <Image
                src={service.image || '/images/havan.png'}
                alt={service.titleHi}
                fill
                priority
                className="object-cover"
              />
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-pitambara-400 text-temple-maroon text-[11px] font-bold font-serif">
                {service.badgeHi}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-semibold text-pitambara-400 uppercase tracking-wider block">
              {service.subtitleHi} • {service.titleEn}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-extrabold text-pitambara-100">
              {service.titleHi}
            </h1>
            <p className="text-sm sm:text-base text-pitambara-100/90 leading-relaxed">
              {service.descriptionHi}
            </p>
            {service.descriptionEn && (
              <p className="text-xs text-pitambara-200/75 leading-relaxed">
                {service.descriptionEn}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/havan-booking?service=${encodeURIComponent(service.slug)}`}
                className="px-6 py-3 rounded-full font-serif font-bold text-xs sm:text-sm text-temple-maroon bg-gradient-to-r from-pitambara-300 via-pitambara-400 to-pitambara-500 hover:to-pitambara-400 shadow-divine-sm flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>इस पूजा को बुक करें (Book This Puja)</span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-emerald-300 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 flex items-center space-x-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>

        {/* Key Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Significance & Purpose */}
          <div className="p-6 rounded-3xl bg-temple-maroon/60 border border-pitambara-500/30 space-y-4">
            <h2 className="text-lg font-serif font-bold text-pitambara-200 flex items-center space-x-2">
              <Shield className="w-5 h-5 text-pitambara-400" />
              <span>धार्मिक महत्व एवं उद्देश्य (Significance & Purpose)</span>
            </h2>
            {service.significanceHi && (
              <div className="text-xs sm:text-sm text-pitambara-100/90 leading-relaxed">
                <strong className="text-pitambara-300 block mb-1">धार्मिक महत्व:</strong>
                {service.significanceHi}
              </div>
            )}
            {service.purposeHi && (
              <div className="text-xs sm:text-sm text-pitambara-100/90 leading-relaxed">
                <strong className="text-pitambara-300 block mb-1">अनुष्ठान का उद्देश्य:</strong>
                {service.purposeHi}
              </div>
            )}
          </div>

          {/* Duration, Locations & Pricing */}
          <div className="p-6 rounded-3xl bg-temple-maroon/60 border border-pitambara-500/30 space-y-4">
            <h2 className="text-lg font-serif font-bold text-pitambara-200 flex items-center space-x-2">
              <Clock className="w-5 h-5 text-pitambara-400" />
              <span>समय, स्थान एवं शुल्क विवरण</span>
            </h2>

            {service.durationHi && (
              <div className="text-xs sm:text-sm text-pitambara-200/90">
                <strong className="text-pitambara-300">अनुमानित अवधि:</strong> {service.durationHi}
              </div>
            )}

            <div className="space-y-1.5">
              <strong className="text-xs sm:text-sm text-pitambara-300 block">उपलब्ध स्थान:</strong>
              <ul className="space-y-1 text-xs text-pitambara-200/90">
                {(service.locations || ['temple', 'home']).map((loc: string) => (
                  <li key={loc} className="flex items-center space-x-2">
                    <MapPin className="w-3.5 h-3.5 text-pitambara-400 shrink-0" />
                    <span>{locationLabels[loc] || loc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-2xl bg-temple-darkBg/80 border border-pitambara-500/30 space-y-1">
              <div className="text-xs sm:text-sm font-bold text-pitambara-200 flex items-center space-x-1.5">
                <IndianRupee className="w-4 h-4 text-pitambara-400" />
                <span>{priceDisplay}</span>
              </div>
              <p className="text-[11px] text-pitambara-200/75">
                {service.pricing?.customQuotationNoteHi ||
                  'अंतिम शुल्क पूजा विधि, सामग्री एवं स्थान के आधार पर पंडित जी द्वारा निश्चित किया जाएगा।'}
              </p>
            </div>
          </div>
        </div>

        {/* Process Steps & Samagri / Preparation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-temple-maroon/60 border border-pitambara-500/30 space-y-4">
            <h2 className="text-lg font-serif font-bold text-pitambara-200 flex items-center space-x-2">
              <ListOrdered className="w-5 h-5 text-pitambara-400" />
              <span>सामान्य पूजा / हवन प्रक्रिया</span>
            </h2>
            <ol className="space-y-2.5 text-xs sm:text-sm text-pitambara-100/90">
              {(service.processStepsHi || []).map((step: string, i: number) => (
                <li key={i} className="flex items-start space-x-2.5">
                  <span className="w-5 h-5 rounded-full bg-pitambara-400/20 border border-pitambara-400/50 text-pitambara-300 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="p-6 rounded-3xl bg-temple-maroon/60 border border-pitambara-500/30 space-y-4">
            <h2 className="text-lg font-serif font-bold text-pitambara-200 flex items-center space-x-2">
              <Package className="w-5 h-5 text-pitambara-400" />
              <span>आवश्यक सामग्री एवं भक्त तैयारी</span>
            </h2>
            {service.samagriHi && (
              <div className="text-xs sm:text-sm text-pitambara-100/90 leading-relaxed">
                <strong className="text-pitambara-300 block mb-1">प्रमुख सामग्री:</strong>
                {service.samagriHi}
              </div>
            )}
            {service.preparationHi && (
              <div className="text-xs sm:text-sm text-pitambara-100/90 leading-relaxed">
                <strong className="text-pitambara-300 block mb-1">भक्तों के लिए निर्देश:</strong>
                {service.preparationHi}
              </div>
            )}
          </div>
        </div>

        {/* Service FAQs */}
        {Array.isArray(service.faqs) && service.faqs.length > 0 && (
          <div className="p-6 rounded-3xl bg-temple-maroon/50 border border-pitambara-500/30 space-y-4">
            <h2 className="text-lg font-serif font-bold text-pitambara-200">
              इस सेवा से जुड़े प्रश्न (FAQs)
            </h2>
            <div className="space-y-3">
              {service.faqs.map(
                (
                  f: { questionHi: string; answerHi: string },
                  idx: number
                ) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-temple-darkBg/60 border border-pitambara-500/20 space-y-1"
                  >
                    <h3 className="text-sm font-serif font-bold text-pitambara-100 flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-pitambara-400 shrink-0" />
                      <span>{f.questionHi}</span>
                    </h3>
                    <p className="text-xs text-pitambara-200/85 pl-6">{f.answerHi}</p>
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
