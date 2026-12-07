'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, MessageCircle, Clock, Shield, X, ArrowRight, IndianRupee } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { BookingForm } from './BookingForm';
import { TEMPLE_DATA } from '@/lib/templeData';
import { DEFAULT_SERVICES } from '@/lib/defaultSeed';

export interface ServiceItem {
  _id?: string;
  slug: string;
  category: 'baglamukhi' | 'other';
  isSpecialAnushthan?: boolean;
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  descriptionHi: string;
  descriptionEn: string;
  significanceHi: string;
  significanceEn: string;
  durationHi: string;
  durationEn: string;
  badgeHi: string;
  badgeEn: string;
  image: string;
  pricing?: {
    showPrice: boolean;
    pricingType: 'contact' | 'fixed' | 'starting';
    basePrice: number;
    startingPrice: number;
  };
}

export const PujaServicesSection: React.FC<{
  showBookingSection?: boolean;
  onlySpecialAnushthan?: boolean;
}> = ({ showBookingSection = true, onlySpecialAnushthan = false }) => {
  const { t } = useLanguage();
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [activeCategory, setActiveCategory] = useState<'all' | 'baglamukhi' | 'other'>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [whatsappNum, setWhatsappNum] = useState(TEMPLE_DATA.whatsappNumber);
  const [serviceTemplate, setServiceTemplate] = useState(
    'जय माँ बगलामुखी। मुझे {service} करवाना है। कृपया हवन/पूजा की प्रक्रिया, उपलब्ध तारीख और बुकिंग की जानकारी दें।'
  );

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.services) && data.services.length > 0) {
          setServices(data.services);
        }
      })
      .catch(() => { });

    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        if (data?.config) {
          const num = data.config.panditWhatsapp || data.config.whatsapp;
          if (num) setWhatsappNum(String(num).replace(/[^0-9]/g, ''));
          if (data.config.whatsappServiceTemplate) {
            setServiceTemplate(data.config.whatsappServiceTemplate);
          }
        }
      })
      .catch(() => { });
  }, []);

  const filteredServices = services.filter((s) => {
    if (onlySpecialAnushthan && !s.isSpecialAnushthan) return false;
    if (activeCategory !== 'all' && s.category !== activeCategory) return false;
    return true;
  });

  const handleBookNow = (service: ServiceItem) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-temple-sanctum via-temple-darkBg to-temple-sanctum relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          badge={t('पावन धार्मिक सेवाएं', 'Sacred Puja & Havan Services')}
          title={
            onlySpecialAnushthan
              ? t('माँ बगलामुखी विशेष हवन एवं अनुष्ठान', 'Special Maa Baglamukhi Havan & Anushthan')
              : t(
                'माँ बगलामुखी की विशेष पूजा, हवन एवं धार्मिक अनुष्ठान',
                'Maa Baglamukhi Puja, Havan & Religious Services'
              )
          }
          subtitle={t(
            'माँ बगलामुखी की उपासना, हवन, पूजन, मंत्र जाप एवं विशेष अनुष्ठान के लिए पंडित अविनाश बैरागी से संपर्क करें।',
            'Explore authentic Puja, Havan, Mantra Jaap, and Anushthan services available at Nalkheda Temple or at your residence.'
          )}
        />

        {/* Category Filter Tabs */}
        {!onlySpecialAnushthan && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {[
              { id: 'all' as const, hi: 'सभी सेवाएं', en: 'All Services' },
              {
                id: 'baglamukhi' as const,
                hi: 'माँ बगलामुखी सेवाएं',
                en: 'Maa Baglamukhi Services',
              },
              {
                id: 'other' as const,
                hi: 'अन्य धार्मिक अनुष्ठान',
                en: 'Other Vedic Services',
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-serif font-semibold transition-all ${activeCategory === tab.id
                  ? 'bg-pitambara-400 text-temple-maroon shadow-divine-sm'
                  : 'bg-temple-maroon/60 text-pitambara-200 border border-pitambara-500/30 hover:border-pitambara-400/60'
                  }`}
              >
                {t(tab.hi, tab.en)}
              </button>
            ))}
          </div>
        )}

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const msgText = serviceTemplate.replace('{service}', service.titleHi);
            const serviceWhatsappUrl = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(
              msgText
            )}`;

            const priceDisplay = (() => {
              if (!service.pricing?.showPrice || service.pricing.pricingType === 'contact') {
                return t('शुल्क हेतु संपर्क करें', 'Contact for Dakshina / Price');
              }
              if (service.pricing.pricingType === 'fixed' && service.pricing.basePrice > 0) {
                return `₹${service.pricing.basePrice.toLocaleString('en-IN')}`;
              }
              if (service.pricing.pricingType === 'starting' && service.pricing.startingPrice > 0) {
                return t(
                  `₹${service.pricing.startingPrice.toLocaleString('en-IN')} से प्रारंभ`,
                  `Starting ₹${service.pricing.startingPrice.toLocaleString('en-IN')}`
                );
              }
              return t('शुल्क हेतु संपर्क करें', 'Contact for Price');
            })();

            return (
              <div
                key={service.slug}
                className="rounded-3xl bg-temple-maroon/70 border border-pitambara-500/30 overflow-hidden shadow-sanctum hover:border-pitambara-400/60 transition-all duration-300 flex flex-col group"
              >
                {/* Visual Header */}
                <Link
                  href={`/puja-havan/${service.slug}`}
                  className="relative h-48 w-full overflow-hidden bg-temple-darkBg block"
                >
                  <Image
                    src={service.image || '/images/havan.png'}
                    alt={service.titleHi}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-temple-maroon via-temple-maroon/35 to-transparent" />

                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold font-serif bg-pitambara-400 text-temple-maroon shadow-sm">
                    {t(service.badgeHi, service.badgeEn)}
                  </span>
                </Link>

                {/* Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[10px] text-pitambara-400 font-semibold tracking-wider uppercase block">
                      {t(service.subtitleHi, service.subtitleEn)}
                    </span>
                    <Link href={`/puja-havan/${service.slug}`}>
                      <h3 className="text-lg sm:text-xl font-serif font-bold text-pitambara-100 group-hover:text-pitambara-300 transition-colors">
                        {t(service.titleHi, service.titleEn)}
                      </h3>
                    </Link>
                    <p className="text-xs text-pitambara-200/80 leading-relaxed font-sans line-clamp-3">
                      {t(service.descriptionHi, service.descriptionEn)}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="pt-2 border-t border-pitambara-500/20 space-y-1.5 text-[11px] text-pitambara-200/90">
                    {service.durationHi && (
                      <div className="flex items-center space-x-2">
                        <Clock className="w-3.5 h-3.5 text-pitambara-400 shrink-0" />
                        <span className="font-semibold text-pitambara-300">
                          {t('अवधि:', 'Duration:')}
                        </span>
                        <span>{t(service.durationHi, service.durationEn)}</span>
                      </div>
                    )}
                    <div className="flex items-start space-x-2">
                      <Shield className="w-3.5 h-3.5 text-pitambara-400 shrink-0 mt-0.5" />
                      <span className="font-semibold text-pitambara-300">
                        {t('उद्देश्य:', 'Purpose:')}
                      </span>
                      <span className="line-clamp-2">
                        {t(service.significanceHi, service.significanceEn)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <IndianRupee className="w-3.5 h-3.5 text-pitambara-400 shrink-0" />
                      <span className="font-semibold text-pitambara-300">
                        {t('दक्षिणा / शुल्क:', 'Charges:')}
                      </span>
                      <span className="text-pitambara-200">{priceDisplay}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2 pt-2">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleBookNow(service)}
                        className="w-full py-2.5 rounded-full font-serif font-bold text-xs tracking-wide text-temple-maroon bg-gradient-to-r from-pitambara-300 via-pitambara-400 to-pitambara-500 hover:from-pitambara-200 hover:to-pitambara-400 shadow-sm transition-all flex items-center justify-center space-x-1 cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3 text-temple-maroon" />
                        <span>{t('बुक करें', 'Book')}</span>
                      </button>

                      <a
                        href={serviceWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 rounded-full text-xs font-semibold text-emerald-300 bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/40 transition-all flex items-center justify-center space-x-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <Link
                      href={`/puja-havan/${service.slug}`}
                      className="w-full py-2 rounded-full text-[11px] font-semibold text-pitambara-300 hover:text-pitambara-100 bg-black/25 hover:bg-black/40 border border-pitambara-500/20 flex items-center justify-center space-x-1 transition-all"
                    >
                      <span>{t('पूजा विधि व विवरण देखें', 'View Full Ritual Details')}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inline Booking Section below services */}
        {showBookingSection && (
          <div className="mt-16 max-w-3xl mx-auto">
            <BookingForm />
          </div>
        )}
      </div>

      {/* Modal Popup for Fast Booking */}
      {modalOpen && selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-temple-sanctum border-2 border-pitambara-400 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-pitambara-300 hover:text-white rounded-full bg-white/10"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>

            <BookingForm
              initialServiceId={selectedService.slug}
              isModal={true}
              onSuccess={() => {
                setTimeout(() => setModalOpen(false), 6000);
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
};
