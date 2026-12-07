import type { Metadata } from 'next';
import { GallerySection } from '@/components/sections/GallerySection';

export const metadata: Metadata = {
  title: 'पावन दर्शन चित्र वीथिका | Photo Gallery Maa Baglamukhi Temple Nalkheda',
  description:
    'माँ बगलामुखी माता मंदिर नलखेड़ा के गर्भगृह, अखंड ज्योति, पावन हवनशाला, लखुंदर नदी तट एवं प्रमुख उत्सवों के दिव्य चित्र।',
};

export default function GalleryPage() {
  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <GallerySection />
      </div>
    </main>
  );
}
