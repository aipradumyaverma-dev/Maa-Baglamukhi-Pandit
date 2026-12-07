import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Flame, Compass, Sparkles, MapPin, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TEMPLE_DATA } from '@/lib/templeData';

export const metadata: Metadata = {
  title: 'मंदिर का पावन इतिहास एवं महत्व | Shri Maa Baglamukhi Temple Nalkheda',
  description:
    'मध्य प्रदेश के आगर मालवा जिले में लखुंदर नदी के तट पर स्थित माँ बगलामुखी के महाभारत कालीन सिद्धपीठ का संपूर्ण इतिहास, धार्मिक मान्यताएं एवं महत्व।',
};

export default function AboutTemplePage() {
  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="महाभारत कालीन सिद्धपीठ"
          title="श्री माँ बगलामुखी मंदिर नलखेड़ा: इतिहास व धार्मिक महत्व"
          subtitle="लखुंदर नदी के पावन तट पर सदियों से आस्था, तपस्या और विजय का साक्षी पावन धाम।"
        />

        {/* Feature Hero Banner */}
        <div className="relative aspect-[16/9] max-h-[480px] w-full rounded-3xl overflow-hidden border-2 border-pitambara-400/40 shadow-sanctum mb-12 bg-temple-maroon">
          <Image
            src="/images/temple.png"
            alt="माँ बगलामुखी मंदिर नलखेड़ा"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-temple-darkBg via-temple-darkBg/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 p-4 sm:p-6 rounded-2xl bg-temple-maroon/90 backdrop-blur-md border border-pitambara-500/40 max-w-2xl">
            <span className="text-xs text-pitambara-400 uppercase tracking-widest font-bold">
              ॥ लखुंदर संगम ॥
            </span>
            <h2 className="text-lg sm:text-2xl font-serif font-bold text-pitambara-100 mt-1">
              नलखेड़ा सिद्धपीठ की स्थापना एवं धार्मिक पृष्ठभूमि
            </h2>
            <p className="text-xs text-pitambara-200/80 mt-1">
              महाभारत कालीन मान्यतानुसार धर्मराज युधिष्ठिर द्वारा स्थापित एवं पूजित त्रिशक्ति धाम।
            </p>
          </div>
        </div>

        {/* In-depth Historical Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-6 text-sm sm:text-base text-pitambara-100/90 leading-relaxed font-sans">
            <div className="p-6 rounded-3xl bg-temple-maroon/60 border border-pitambara-500/30 space-y-4">
              <h3 className="text-xl font-serif font-bold text-pitambara-200">
                1. महाभारत कालीन मान्यता एवं युधिष्ठिर की तपस्या
              </h3>
              <p>
                मध्य प्रदेश के आगर मालवा जिले में लखुंदर नदी के तट पर स्थित माँ बगलामुखी का यह मंदिर भारतवर्ष के सबसे प्रतिष्ठित एवं जाग्रत शक्तिपीठों में से एक है। धार्मिक मान्यताओं एवं स्थानीय परंपरा के अनुसार, महाभारत काल में जब पांडव अज्ञातवास एवं संकट में थे, तब भगवान श्रीकृष्ण ने महाराज युधिष्ठिर को कौरवों पर विजय और अधर्म के नाश हेतु माँ बगलामुखी की आराधना करने का परामर्श दिया था।
              </p>
              <p>
                महाराज युधिष्ठिर ने इसी पावन स्थान पर माँ की कठोर तपस्या व अनुष्ठान किया था। माँ बगलामुखी की कृपा से पांडवों को युद्ध में विजय और अंततः धर्म की स्थापना प्राप्त हुई।
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-temple-maroon/60 border border-pitambara-500/30 space-y-4">
              <h3 className="text-xl font-serif font-bold text-pitambara-200">
                2. त्रिशक्ति पीठ का दिव्य गर्भगृह
              </h3>
              <p>
                नलखेड़ा मंदिर का गर्भगृह अत्यंत अद्वितीय है। यहाँ केवल माँ बगलामुखी ही नहीं, बल्कि उनके साथ त्रिशक्ति रूप में भगवान हनुमान एवं काल भैरव जी की पावन प्रतिमाएं भी विराजमान हैं।
              </p>
              <ul className="space-y-2 text-xs sm:text-sm pl-4 list-disc text-pitambara-200/85">
                <li>
                  <strong>माँ बगलामुखी:</strong> पीताम्बरी स्वरूप में समस्त संकटों व विरोधियों को स्तम्भित करने वाली सर्वोच्च शक्ति।
                </li>
                <li>
                  <strong>भगवान हनुमान:</strong> संकटमोचन एवं भक्तों के रक्षक के रूप में दाहिनी ओर विराजमान।
                </li>
                <li>
                  <strong>भगवान भैरव:</strong> तंत्र शास्त्र के अधिष्ठाता एवं क्षेत्रपाल के रूप में उपस्थित।
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-3xl bg-temple-maroon/60 border border-pitambara-500/30 space-y-4">
              <h3 className="text-xl font-serif font-bold text-pitambara-200">
                3. अखण्ड ज्योति एवं पावन हवनशाला
              </h3>
              <p>
                मंदिर के गर्भगृह में महाभारत काल से निरंतर एक अखण्ड ज्योति प्रज्वलित है। यह दिव्य ज्योति कभी बुझी नहीं है। मंदिर परिसर में स्थित पावन हवनशाला में नित्य वैदिक मंत्रोच्चार के साथ पीली सरसों, हल्दी और विशेष हविष्यान्न से हवन सम्पन्न होता है।
              </p>
            </div>
          </div>

          {/* Right Sidebar: Quick Facts & Booking Callout */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-temple-maroon/80 border border-pitambara-400/40 shadow-sanctum space-y-4">
              <span className="text-[11px] text-pitambara-400 uppercase tracking-widest font-bold">
                ॥ मुख्य आकर्षण ॥
              </span>
              <h4 className="text-base font-serif font-bold text-pitambara-100">
                मंदिर की पावन विशेषताएं
              </h4>
              <div className="space-y-3 text-xs text-pitambara-200/90">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-pitambara-400 shrink-0" />
                  <span>विश्व का एकमात्र स्वयंभू त्रिशक्ति विग्रह</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Flame className="w-4 h-4 text-pitambara-400 shrink-0" />
                  <span>सदियों से जलती हुई अखंड ज्योति</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Compass className="w-4 h-4 text-pitambara-400 shrink-0" />
                  <span>लखुंदर नदी के प्राकृतिक तट पर अवस्थिति</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-pitambara-400 shrink-0" />
                  <span>उज्जैन महाकाल से केवल 100 किमी दूर</span>
                </div>
              </div>

              <div className="pt-4 border-t border-pitambara-500/20">
                <Link
                  href="/puja-havan"
                  className="w-full py-3 rounded-full font-serif font-bold text-xs uppercase tracking-wider text-temple-maroon bg-gradient-to-r from-pitambara-300 to-pitambara-500 hover:to-pitambara-400 shadow flex items-center justify-center space-x-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-temple-maroon" />
                  <span>पूजा एवं हवन बुक करें</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
