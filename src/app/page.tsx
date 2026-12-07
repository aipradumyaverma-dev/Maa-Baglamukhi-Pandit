import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { TimingsWidget } from '@/components/sections/TimingsWidget';
import { MaaBaglamukhiSection } from '@/components/sections/MaaBaglamukhiSection';
import { PanditPreviewSection } from '@/components/sections/PanditPreviewSection';
import { PujaServicesSection } from '@/components/sections/PujaServicesSection';
import { SpecialAnushthanSection } from '@/components/sections/SpecialAnushthanSection';
import { BookingProcessSection } from '@/components/sections/BookingProcessSection';
import { BookingForm } from '@/components/sections/BookingForm';
import { WhyChooseSection } from '@/components/sections/WhyChooseSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FestivalsSection } from '@/components/sections/FestivalsSection';
import { HowToReachSection } from '@/components/sections/HowToReachSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { KnowledgePreviewSection } from '@/components/sections/KnowledgePreviewSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { getFAQSchema } from '@/lib/seo';

export default function HomePage() {
  const faqSchema = getFAQSchema();

  return (
    <main className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* 1. Premium Maa Baglamukhi Hero Section */}
      <HeroSection />

      {/* 2. Introduction to Maa Baglamukhi Mata Temple & Timings */}
      <AboutSection />
      <TimingsWidget />

      {/* 3. Temple Religious Significance & Maa Pitambara Swaroop */}
      <MaaBaglamukhiSection />

      {/* 4. Pandit Ji Introduction & Profile Preview */}
      <PanditPreviewSection />

      {/* 5. Religious Services & Puja Categories */}
      <PujaServicesSection showBookingSection={false} />

      {/* 6. Special Havan and Anushthan Section */}
      <SpecialAnushthanSection />

      {/* 7. How the Booking Process Works */}
      <BookingProcessSection />

      {/* 8. Temple & Home-Visit Booking Section */}
      <section className="py-16 bg-temple-sanctum border-t border-pitambara-500/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <BookingForm />
        </div>
      </section>

      {/* 9. Why Choose Our Services */}
      <WhyChooseSection />

      {/* 10. Authentic Havan & Pujan Gallery */}
      <GallerySection />

      {/* 11. Verified Devotee Testimonials */}
      <TestimonialsSection />

      {/* Festivals & How to Reach Temple Info */}
      <FestivalsSection />
      <HowToReachSection />

      {/* 12. Frequently Asked Questions */}
      <FAQSection />

      {/* 13. Religious Knowledge Center Preview */}
      <KnowledgePreviewSection />

      {/* 14. Contact & WhatsApp Section */}
      <ContactSection />
    </main>
  );
}
