import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Sun, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TEMPLE_DATA } from '@/lib/templeData';

export const metadata: Metadata = {
  title: 'माँ बगलामुखी का पावन स्वरूप एवं महत्व | Maa Baglamukhi Swaroop Nalkheda',
  description:
    'दस महाविद्याओं में अष्टम महाविद्या माँ पीताम्बरा बगलामुखी का दिव्य स्वरूप, स्तम्भन शक्ति, पीले रंग का महत्व एवं वैदिक साधना विधान।',
};

export default function MaaBaglamukhiPage() {
  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="अष्टम महाविद्या • माँ पीताम्बरा"
          title="माँ बगलामुखी का पावन दिव्य स्वरूप"
          subtitle="वाणी, बुद्धि, स्तम्भन और विजय की अधिष्ठात्री देवी के स्वरूप एवं आध्यात्मिक दर्शन।"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden p-2.5 bg-gradient-to-tr from-pitambara-500/50 via-temple-red/30 to-pitambara-300/40 border-2 border-pitambara-400 shadow-divine-lg">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-temple-darkBg">
                <Image
                  src="/images/mata-rani-hero.png"
                  alt="माँ बगलामुखी दिव्य स्वरूप"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-pitambara-100/90 leading-relaxed font-sans">
            <div className="p-6 rounded-3xl bg-temple-maroon/60 border border-pitambara-500/30 space-y-3">
              <span className="text-[10px] text-pitambara-400 font-bold uppercase tracking-widest block">
                ॥ दिव्य ध्यान श्लोक ॥
              </span>
              <p className="font-serif italic text-xs sm:text-sm text-pitambara-200">
                "मध्येसुधाब्धि मणिमण्डपरत्नवेद्यां सिंहासनाेपरिगतां परिपीतवर्णां।<br />
                पीताम्बराभरणमाल्यविभूषिताङ्गीं देवीं स्मरामि धृतमुद्गरवैरिजिव्हाम्॥"
              </p>
            </div>

            <p>
              माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या हैं। उन्हें "पीताम्बरा" भी कहा जाता है क्योंकि उनका सम्पूर्ण स्वरूप स्वर्णिम पीले रंग से सुशोभित है। माँ पीले वस्त्र, पीली मालाएं और स्वर्ण आभूषण धारण करती हैं।
            </p>
            <p>
              तंत्र शास्त्र में माँ बगलामुखी को "स्तम्भन" शक्ति की अधिष्ठात्री देवी माना गया है। स्तम्भन का वास्तविक अर्थ केवल बाह्य विरोधियों को पराजित करना नहीं, अपितु व्यक्ति के अंतःकरण में उपस्थित अहंकार, काम, क्रोध, वासना और अज्ञान रूपी आंतरिक शत्रुओं की गति को रोककर बुद्धि को सत्य व धर्म में स्थिर करना है।
            </p>
          </div>
        </div>

        {/* Significance Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-3xl bg-temple-maroon/70 border border-pitambara-500/30 space-y-3">
            <Sun className="w-6 h-6 text-pitambara-400" />
            <h3 className="text-base font-serif font-bold text-pitambara-100">
              पीले रंग का पावन महत्व
            </h3>
            <p className="text-xs text-pitambara-200/80 leading-relaxed">
              पीला रंग चैतन्य, सूर्य के तेज, ज्ञान और शुचिता का प्रतीक है। यही कारण है कि माँ की पूजा में पीले वस्त्र, हल्दी, पीली सरसों, पीले गेंदे के फूल और बेसन के लड्डुओं का भोग मुख्य रूप से अर्पित किया जाता है।
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-temple-maroon/70 border border-pitambara-500/30 space-y-3">
            <ShieldCheck className="w-6 h-6 text-pitambara-400" />
            <h3 className="text-base font-serif font-bold text-pitambara-100">
              न्याय एवं सत्य की विजय
            </h3>
            <p className="text-xs text-pitambara-200/80 leading-relaxed">
              धार्मिक मान्यतानुसार यदि कोई साधक सत्य के मार्ग पर चलते हुए अनुचित विरोध, झूठे मुकदमे अथवा षड्यंत्र का सामना कर रहा हो, तो माँ बगलामुखी का अनुष्ठान उसके लिए अभेद्य सुरक्षा कवच सिद्ध होता है।
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-temple-maroon/70 border border-pitambara-500/30 space-y-3">
            <HeartHandshake className="w-6 h-6 text-pitambara-400" />
            <h3 className="text-base font-serif font-bold text-pitambara-100">
              साधना एवं आचार विचार
            </h3>
            <p className="text-xs text-pitambara-200/80 leading-relaxed">
              माँ बगलामुखी की साधना में शुद्ध आचरण, सात्विक भोजन, ब्रह्मचर्य और मन की पवित्रता अनिवार्य मानी गई है। नलखेड़ा के वैदिक ब्राह्मण इन्हीं कड़े नियमों का पालन करते हुए भक्तों के नाम से अनुष्ठान करते हैं।
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/puja-havan"
            className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-full font-serif font-bold text-xs uppercase tracking-wider text-temple-maroon bg-gradient-to-r from-pitambara-300 via-pitambara-400 to-pitambara-500 hover:to-pitambara-400 shadow-divine-md transition-all"
          >
            <Sparkles className="w-4 h-4 text-temple-maroon" />
            <span>माँ बगलामुखी पूजा एवं हवन बुक करें</span>
            <ArrowRight className="w-4 h-4 text-temple-maroon" />
          </Link>
        </div>
      </div>
    </main>
  );
}
