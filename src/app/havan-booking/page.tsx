import type { Metadata } from 'next';
import { BookingForm } from '@/components/sections/BookingForm';
import { BookingProcessSection } from '@/components/sections/BookingProcessSection';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'हवन एवं पूजन ऑनलाइन बुकिंग Enquiry | माँ बगलामुखी मंदिर नलखेड़ा',
  description:
    'नलखेड़ा मंदिर या अपने घर पर माँ बगलामुखी हवन, पूजन, मंत्र जाप एवं अनुष्ठान के लिए ऑनलाइन booking enquiry भेजें।',
};

export default function HavanBookingPage({
  searchParams,
}: {
  searchParams: { service?: string; location?: string };
}) {
  const initialLoc =
    searchParams?.location === 'home' || searchParams?.location === 'other'
      ? searchParams.location
      : 'temple';

  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge="ऑनलाइन बुकिंग Enquiry"
          title="माँ बगलामुखी हवन एवं पूजन बुकिंग"
          subtitle="नलखेड़ा मंदिर में अथवा भक्त के घर/अन्य स्थान पर धार्मिक अनुष्ठान हेतु अपनी enquiry दर्ज करें।"
        />

        <div className="max-w-3xl mx-auto mb-16">
          <BookingForm
            initialServiceId={searchParams?.service}
            initialLocationType={initialLoc}
          />
        </div>
      </div>

      <BookingProcessSection />
    </main>
  );
}
