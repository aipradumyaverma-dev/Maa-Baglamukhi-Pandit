'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { TEMPLE_DATA } from '@/lib/templeData';

export const MobileBottomBar: React.FC = () => {
  const { t } = useLanguage();
  const [cfg, setCfg] = useState({
    phone: TEMPLE_DATA.phone,
    whatsapp: TEMPLE_DATA.whatsappNumber,
  });

  useEffect(() => {
    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        if (data?.config) {
          setCfg({
            phone: data.config.panditPhone || data.config.phone || TEMPLE_DATA.phone,
            whatsapp: String(
              data.config.panditWhatsapp || data.config.whatsapp || TEMPLE_DATA.whatsappNumber
            ).replace(/[^0-9]/g, ''),
          });
        }
      })
      .catch(() => { });
  }, []);

  const whatsappUrl = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(
    'जय माँ बगलामुखी। मुझे नलखेड़ा में पूजा/हवन एवं उपलब्ध तारीख की जानकारी चाहिए।'
  )}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-temple-darkBg/95 backdrop-blur-lg border-t border-pitambara-500/40 px-3 py-2.5 shadow-2xl safe-area-bottom">
      <div className="grid grid-cols-3 gap-2 items-center">
        <a
          href={`tel:${cfg.phone}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-temple-maroon/90 border border-pitambara-600/40 text-pitambara-200 active:scale-95 transition-all text-center"
        >
          <Phone className="w-4 h-4 text-pitambara-400 mb-0.5" />
          <span className="text-[11px] font-medium leading-tight">
            {t('कॉल करें', 'Call')}
          </span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 active:scale-95 transition-all text-center"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400 mb-0.5" />
          <span className="text-[11px] font-medium leading-tight">
            {t('व्हाट्सएप', 'WhatsApp')}
          </span>
        </a>

        <Link
          href="/havan-booking"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-gradient-to-r from-pitambara-500 via-pitambara-400 to-pitambara-600 text-temple-maroon font-serif font-bold shadow-divine-sm active:scale-95 transition-all text-center"
        >
          <Sparkles className="w-4 h-4 text-temple-maroon mb-0.5" />
          <span className="text-[11px] leading-tight">
            {t('हवन बुकिंग', 'Book Havan')}
          </span>
        </Link>
      </div>
    </div>
  );
};
