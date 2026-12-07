'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { useLanguage } from '../layout/LanguageContext';

export const AkhandDiya: React.FC<{ interactive?: boolean }> = ({ interactive = true }) => {
  const [litCount, setLitCount] = useState(108);
  const [hasLit, setHasLit] = useState(false);
  const [showBlessing, setShowBlessing] = useState(false);
  const { t } = useLanguage();

  const handleLightDiya = () => {
    if (!hasLit) {
      setLitCount((c) => c + 1);
      setHasLit(true);
      setShowBlessing(true);
      setTimeout(() => setShowBlessing(false), 4000);
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Diya Visual */}
      <div className="relative w-28 h-24 flex items-center justify-center">
        {/* Glow halo */}
        <div className="absolute top-2 w-20 h-20 bg-pitambara-400/25 rounded-full blur-xl pointer-events-none animate-pulse-subtle" />

        {/* Flame animation */}
        <div className="absolute -top-3 z-10 flex flex-col items-center">
          <motion.div
            animate={{
              scale: [1, 1.15, 0.95, 1.1, 1],
              rotate: [-1, 2, -2, 1, 0],
              filter: [
                'drop-shadow(0 0 10px rgba(245, 158, 11, 0.9))',
                'drop-shadow(0 0 18px rgba(251, 191, 36, 1))',
                'drop-shadow(0 0 12px rgba(245, 158, 11, 0.85))',
              ],
            }}
            transition={{
              repeat: Infinity,
              duration: 2.2,
              ease: 'easeInOut',
            }}
            className="w-5 h-9 rounded-full bg-gradient-to-t from-red-600 via-pitambara-400 to-yellow-100 origin-bottom"
            style={{ borderRadius: '50% 50% 35% 35% / 60% 60% 40% 40%' }}
          >
            {/* Inner blue-white core */}
            <div
              className="w-2 h-4 mx-auto mt-4 rounded-full bg-white opacity-80"
              style={{ borderRadius: '50% 50% 30% 30%' }}
            />
          </motion.div>
        </div>

        {/* Brass Diya Vessel SVG */}
        <svg
          viewBox="0 0 100 50"
          className="w-24 h-14 text-pitambara-500 drop-shadow-md z-0 mt-3"
          fill="none"
        >
          <defs>
            <linearGradient id="brassGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="35%" stopColor="#E5A910" />
              <stop offset="70%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <linearGradient id="rimGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B45309" />
              <stop offset="50%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>
          {/* Base Stand */}
          <ellipse cx="50" cy="45" rx="20" ry="4" fill="url(#brassGradient)" />
          {/* Main Bowl */}
          <path
            d="M 12 18 Q 50 46 88 18 Q 50 30 12 18 Z"
            fill="url(#brassGradient)"
            stroke="#92400E"
            strokeWidth="0.8"
          />
          {/* Top Rim */}
          <ellipse cx="50" cy="18" rx="38" ry="6" fill="url(#rimGradient)" />
          {/* Inner oil reservoir */}
          <ellipse cx="50" cy="19" rx="30" ry="3.5" fill="#451A03" opacity="0.85" />
        </svg>
      </div>

      {/* Interactive Prayer Button */}
      {/* {interactive && (
        <div className="mt-2 flex flex-col items-center">
          <motion.button
            type="button"
            onClick={handleLightDiya}
            disabled={hasLit}
            whileHover={!hasLit ? { scale: 1.05 } : {}}
            whileTap={!hasLit ? { scale: 0.95 } : {}}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-md ${
              hasLit
                ? 'bg-pitambara-700/60 text-pitambara-200 border border-pitambara-500/50 cursor-default'
                : 'bg-gradient-to-r from-pitambara-500 via-pitambara-400 to-pitambara-600 text-temple-maroon hover:shadow-divine-sm cursor-pointer border border-pitambara-200'
            }`}
          >
            {hasLit ? (
              <>
                <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
                <span>{t('दीप प्रज्वलित हुआ', 'Diya Offered')}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-temple-maroon" />
                <span>{t('दीप प्रज्वलित करें', 'Light a Sacred Lamp')}</span>
              </>
            )}
          </motion.button>

          <span className="text-[11px] text-pitambara-200/80 mt-1 font-serif">
            {litCount} {t('भक्तों द्वारा प्रज्वलित', 'Devotees Have Offered')}
          </span>

          <AnimatePresence>
            {showBlessing && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="absolute -top-10 bg-temple-maroon/95 text-pitambara-300 text-xs px-3 py-1.5 rounded-lg border border-pitambara-400/50 shadow-divine-sm whitespace-nowrap z-30"
              >
                🙏 {t('माँ बगलामुखी का दिव्य आशीर्वाद आप पर बना रहे!', 'Maa Baglamukhi bless you with peace and victory!')}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )} */}
    </div>
  );
};
