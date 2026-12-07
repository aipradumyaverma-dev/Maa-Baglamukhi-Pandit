import type { Metadata } from 'next';
import { PujaServicesSection } from '@/components/sections/PujaServicesSection';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'माँ बगलामुखी विशेष पूजा, हवन एवं अनुष्ठान बुकिंग | Nalkheda Mandir',
  description:
    'नलखेड़ा स्थित माँ बगलामुखी मंदिर में विशेष हवन, शत्रु बाधा निवारण, नवरात्रि अनुष्ठान, ग्रह शांति एवं महामृत्युंजय जाप की ऑनलाइन बुकिंग एवं जानकारी।',
};

export default function PujaHavanPage() {
  return (
    <main className="py-12 sm:py-16 bg-temple-sanctum">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <PujaServicesSection showBookingSection={true} />
      </div>
    </main>
  );
}
