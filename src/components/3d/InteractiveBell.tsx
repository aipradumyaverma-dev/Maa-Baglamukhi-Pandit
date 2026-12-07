'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { templeBell } from '@/lib/bellAudio';
import { useLanguage } from '../layout/LanguageContext';

export const InteractiveBell: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const [ringing, setRinging] = useState(false);
  const [ripples, setRipples] = useState<number[]>([]);
  const { t } = useLanguage();

  const handleRing = () => {
    templeBell.ring();
    setRinging(true);
    setRipples((prev) => [...prev, Date.now()]);

    setTimeout(() => {
      setRinging(false);
    }, 1800);
  };

  const scaleClass = size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-20 h-20' : 'w-14 h-14';

  return (
    <div className="relative inline-flex flex-col items-center">
      {/* Sound wave ripple rings */}
      {ripples.map((id) => (
        <motion.div
          key={id}
          initial={{ scale: 0.8, opacity: 0.9 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute inset-0 rounded-full border-2 border-pitambara-400 pointer-events-none"
        />
      ))}

      {/* Hanging Chain */}
      <div className="w-1 h-6 bg-gradient-to-b from-pitambara-600 via-pitambara-400 to-pitambara-600 rounded-t" />

      {/* Bell Button */}
      <motion.button
        type="button"
        onClick={handleRing}
        animate={
          ringing
            ? {
                rotate: [0, -18, 16, -12, 10, -6, 3, 0],
                transition: { duration: 1.6, ease: 'easeInOut' },
              }
            : {}
        }
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        title={t('मंदिर की पावन घंटी बजाएं (क्लिक करें)', 'Ring the Sacred Temple Bell (Click)')}
        aria-label="Ring Temple Bell"
        className={`relative ${scaleClass} rounded-full flex items-center justify-center bg-gradient-to-br from-pitambara-300 via-pitambara-500 to-pitambara-700 shadow-divine-md cursor-pointer border-2 border-pitambara-200 focus:outline-none focus:ring-2 focus:ring-pitambara-400`}
      >
        {/* Brass Bell SVG */}
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-3/5 h-3/5 text-temple-maroon drop-shadow"
        >
          <path d="M12 2C10.9 2 10 2.9 10 4V4.29C7.03 5.17 5 7.9 5 11.2V17L3 19V20H21V19L19 17V11.2C19 7.9 16.97 5.17 14 4.29V4C14 2.9 13.1 2 12 2ZM12 23C13.1 23 14 22.1 14 21H10C10 22.1 10.9 23 12 23Z" />
        </svg>

        {/* Golden Ping indicator */}
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pitambara-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-pitambara-300"></span>
        </span>
      </motion.button>

      {/* Sacred Tooltip Prompt */}
      <span className="mt-1 text-[10px] tracking-wide text-pitambara-300 font-medium whitespace-nowrap opacity-90">
        {ringing ? '🔔 ' + t('नाद गूँज रहा है...', 'Resonating...') : '🔔 ' + t('घंटी बजाएं', 'Ring Bell')}
      </span>
    </div>
  );
};
