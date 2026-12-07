import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, MessageCircle, Sparkles, CheckCircle2, Info, ArrowRight } from 'lucide-react';
import { getPublicPanditProfile, getPublicServices, getPublicTempleConfig } from '@/lib/dataAccess';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'पंडित अविनाश बैरागी | माँ बगलामुखी पूजा एवं धार्मिक अनुष्ठान सेवा नलखेड़ा',
  description:
    'पंडित अविनाश बैरागी (नलखेड़ा, आगर मालवा) से माँ बगलामुखी पूजा, हवन, मंत्र जाप एवं गृह-भेंट अनुष्ठान के लिए संपर्क एवं ऑनलाइन enquiry भेजें।',
};

export default async function PanditJiPage() {
  const [profile, services, config] = await Promise.all([
    getPublicPanditProfile(),
    getPublicServices(true),
    getPublicTempleConfig(),
  ]);

  const phone = config?.panditPhone || config?.phone || '+917470672478';
  const whatsapp = String(config?.panditWhatsapp || config?.whatsapp || '917470672478').replace(
    /[^0-9]/g,
    ''
  );
  const whatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    'जय माँ बगलामुखी। पंडित अविनाश बैरागी जी, मुझे माँ बगलामुखी पूजा/हवन के लिए समय एवं उपलब्धता की जानकारी चाहिए।'
  )}`;

  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <SectionHeading
          badge="धार्मिक सेवा एवं मार्गदर्शन • नलखेड़ा"
          title={profile.displayNameHi || 'पंडित अविनाश बैरागी'}
          subtitle={profile.titleHi || 'माँ बगलामुखी पूजा एवं धार्मिक अनुष्ठान सेवा'}
        />

        {/* Profile Overview Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-temple-maroon/70 border border-pitambara-500/35 rounded-3xl p-6 sm:p-10 shadow-sanctum">
          <div className="lg:col-span-4 flex flex-col items-center space-y-4">
            <div className="relative w-full max-w-xs aspect-[4/5] rounded-3xl overflow-hidden border-2 border-pitambara-400/70 shadow-divine-md bg-temple-darkBg">
              <Image
                src={profile.photoUrl || '/images/pandit-placeholder.svg'}
                alt={profile.displayNameHi || 'पंडित अविनाश बैरागी'}
                fill
                priority
                className="object-cover"
              />
            </div>

            <div className="text-center space-y-1">
              <h2 className="text-lg font-serif font-bold text-pitambara-100">
                {profile.displayNameHi}
              </h2>
              <p className="text-xs text-pitambara-300">{profile.displayNameEn}</p>
              <p className="text-xs text-pitambara-200/80 flex items-center justify-center pt-1">
                <MapPin className="w-3.5 h-3.5 mr-1 text-pitambara-400" />
                {profile.locationHi}
              </p>
            </div>

            <div className="w-full flex flex-col gap-2.5 pt-2">
              <Link
                href="/havan-booking"
                className="w-full py-3 rounded-full text-center font-serif font-bold text-xs text-temple-maroon bg-gradient-to-r from-pitambara-300 via-pitambara-400 to-pitambara-500 hover:to-pitambara-400 shadow-divine-sm flex items-center justify-center space-x-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>हवन / पूजा Enquiry भेजें</span>
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full text-center text-xs font-semibold text-emerald-300 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 flex items-center justify-center space-x-1.5"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp पर संपर्क करें</span>
              </a>
              <a
                href={`tel:${phone}`}
                className="w-full py-3 rounded-full text-center text-xs font-semibold text-pitambara-200 bg-temple-darkBg/80 hover:bg-temple-darkBg border border-pitambara-500/30 flex items-center justify-center space-x-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-pitambara-400" />
                <span>कॉल करें: {phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="p-6 rounded-2xl bg-temple-darkBg/60 border border-pitambara-500/25 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-pitambara-400">
                ॥ परिचय एवं सेवा उद्देश्य ॥
              </span>
              <div className="text-sm sm:text-base text-pitambara-100/90 leading-relaxed whitespace-pre-line font-sans">
                {profile.bioHi}
              </div>
              {profile.bioEn && (
                <div className="pt-3 border-t border-pitambara-500/15 text-xs text-pitambara-200/75 leading-relaxed whitespace-pre-line">
                  {profile.bioEn}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-temple-darkBg/70 border border-pitambara-500/25 space-y-3">
                <h3 className="text-sm font-serif font-bold text-pitambara-300 uppercase tracking-wider">
                  धार्मिक सेवा क्षेत्र (Religious Expertise)
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-pitambara-200/90">
                  {(profile.specializationsHi || []).map((item: string, idx: number) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-pitambara-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-temple-darkBg/70 border border-pitambara-500/25 space-y-3">
                <h3 className="text-sm font-serif font-bold text-pitambara-300 uppercase tracking-wider">
                  उपलब्ध सेवा स्थान (Service Locations)
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-pitambara-200/90">
                  {(profile.serviceLocationsHi || []).map((loc: string, idx: number) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <MapPin className="w-4 h-4 text-pitambara-400 shrink-0 mt-0.5" />
                      <span>{loc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-black/30 border border-pitambara-500/25 text-xs text-pitambara-200/85 flex items-start space-x-2.5">
              <Info className="w-4 h-4 text-pitambara-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p>{profile.availabilityNoteHi}</p>
                <p className="text-pitambara-300/70">
                  नोट: यह वेबसाइट मंदिर की आधिकारिक संस्थागत जानकारी को पंडित जी की व्यक्तिगत पूजा सेवाओं से स्पष्ट रूप से अलग प्रस्तुत करती है।
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Available Services List */}
        <div className="space-y-6">
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-pitambara-100 text-center">
            पंडित जी द्वारा आयोजित प्रमुख पूजा एवं हवन सेवाएं
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((svc: { slug: string; titleHi: string; subtitleHi: string; durationHi: string }) => (
              <Link
                key={svc.slug}
                href={`/puja-havan/${svc.slug}`}
                className="p-5 rounded-2xl bg-temple-maroon/65 border border-pitambara-500/30 hover:border-pitambara-400 transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <h4 className="text-base font-serif font-bold text-pitambara-100">
                    {svc.titleHi}
                  </h4>
                  <p className="text-xs text-pitambara-200/80 mt-1">{svc.subtitleHi}</p>
                </div>
                <div className="flex items-center justify-between text-xs text-pitambara-300 pt-2 border-t border-pitambara-500/15">
                  <span>{svc.durationHi || 'पंडित जी से चर्चा अनुसार'}</span>
                  <span className="inline-flex items-center space-x-1 font-semibold">
                    <span>विवरण</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
