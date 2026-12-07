'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Quote, MapPin, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';

interface TestimonialType {
  _id?: string;
  devoteeName: string;
  city: string;
  serviceName?: string;
  feedbackHi: string;
  feedbackEn?: string;
  photoUrl?: string;
}

export const TestimonialsSection: React.FC = () => {
  const { t } = useLanguage();
  const [testimonials, setTestimonials] = useState<TestimonialType[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch('/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.testimonials)) {
          setTestimonials(data.testimonials);
        }
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  return (
    <section className="py-16 bg-temple-darkBg relative overflow-hidden border-t border-pitambara-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t('भक्तों के अनुभव', 'Verified Devotee Feedback')}
          title={t('श्रद्धालुओं के विचार एवं अनुभव', 'Devotee Experiences')}
          subtitle={t(
            'केवल भक्तों की अनुमति व सत्यापन के पश्चात प्रकाशित वास्तविक अनुभव।',
            'Genuine devotee feedback published only after verification and consent.'
          )}
        />

        {loaded && testimonials.length === 0 ? (
          <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl bg-temple-maroon/50 border border-pitambara-500/30 text-center space-y-3">
            <ShieldCheck className="w-8 h-8 text-pitambara-400 mx-auto" />
            <h3 className="text-base font-serif font-bold text-pitambara-100">
              {t(
                'सत्यापित भक्त अनुभव शीघ्र यहाँ प्रदर्शित किए जाएंगे',
                'Verified Devotee Feedback Will Appear Here'
              )}
            </h3>
            <p className="text-xs sm:text-sm text-pitambara-200/80 leading-relaxed">
              {t(
                'हम केवल वास्तविक एवं भक्तों की सहमति से प्राप्त अनुभव ही प्रकाशित करते हैं। एडमिन डैशबोर्ड से स्वीकृत अनुभव जोड़े जा सकते हैं।',
                'We publish only genuine devotee experiences with explicit consent. Approved testimonials can be added and managed from the admin dashboard.'
              )}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <div
                key={item._id || idx}
                className="p-6 rounded-3xl bg-temple-maroon/65 border border-pitambara-500/30 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <Quote className="w-6 h-6 text-pitambara-400/60" />
                  <p className="text-xs sm:text-sm text-pitambara-100/90 leading-relaxed italic">
                    &ldquo;{t(item.feedbackHi, item.feedbackEn || item.feedbackHi)}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-pitambara-500/20 flex items-center space-x-3">
                  {item.photoUrl && (
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-pitambara-400/50 shrink-0">
                      <Image src={item.photoUrl} alt={item.devoteeName} fill className="object-cover" />
                    </div>
                  )}
                  <div>
                    <h4 className="text-sm font-serif font-bold text-pitambara-200">
                      {item.devoteeName}
                    </h4>
                    <div className="text-[11px] text-pitambara-300/75 flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-pitambara-400" />
                      <span>{item.city}</span>
                      {item.serviceName && <span>• {item.serviceName}</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
