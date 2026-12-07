import type { Metadata } from 'next';
import { PujaServicesSection } from '@/components/sections/PujaServicesSection';
import { SpecialAnushthanSection } from '@/components/sections/SpecialAnushthanSection';

export const metadata: Metadata = {
  title: 'माँ बगलामुखी विशेष अनुष्ठान एवं महाहवन | Nalkheda',
  description:
    'नलखेड़ा माँ बगलामुखी मंदिर एवं घर पर विशेष हवन, मंत्र जाप और बहुदिवसीय वैदिक अनुष्ठान सेवाएं।',
};

export default function VisheshAnushthanPage() {
  return (
    <main className="bg-temple-sanctum min-h-screen">
      <PujaServicesSection showBookingSection={false} onlySpecialAnushthan={true} />
      <SpecialAnushthanSection />
    </main>
  );
}
