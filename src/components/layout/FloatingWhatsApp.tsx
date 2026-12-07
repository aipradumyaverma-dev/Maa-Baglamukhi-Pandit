'use client';

import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { TEMPLE_DATA } from '@/lib/templeData';

export const FloatingWhatsApp: React.FC = () => {
  const { t } = useLanguage();
  const [whatsappNum, setWhatsappNum] = useState(TEMPLE_DATA.whatsappNumber);
  const [template, setTemplate] = useState(
    'जय माँ बगलामुखी। मुझे माँ बगलामुखी पूजा/हवन की प्रक्रिया, उपलब्ध तारीख और बुकिंग की जानकारी चाहिए।'
  );

  useEffect(() => {
    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        if (data?.config) {
          const num = data.config.panditWhatsapp || data.config.whatsapp;
          if (num) setWhatsappNum(String(num).replace(/[^0-9]/g, ''));
          if (data.config.whatsappGeneralTemplate) {
            setTemplate(data.config.whatsappGeneralTemplate);
          }
        }
      })
      .catch(() => {});
  }, []);

  const url = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(template)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Enquiry"
      className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 group flex items-center space-x-2.5 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 rounded-full shadow-2xl border border-emerald-300/40 transition-all hover:scale-105"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
      </span>
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="text-xs font-semibold hidden sm:inline">
        {t('WhatsApp पूछताछ', 'WhatsApp Enquiry')}
      </span>
    </a>
  );
};
