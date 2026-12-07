'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  centered = true,
}) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      {badge && (
        <div className={`inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-temple-maroon/80 border border-pitambara-500/40 text-pitambara-300 text-xs font-semibold uppercase tracking-wider mb-3 shadow-divine-sm ${centered ? 'mx-auto' : ''}`}>
          <Sparkles className="w-3 h-3 text-pitambara-400" />
          <span>{badge}</span>
        </div>
      )}

      <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-pitambara-100 tracking-tight leading-tight">
        {title}
      </h2>

      {/* Decorative Golden Divider with Center Diamond/Lotus */}
      <div className={`flex items-center space-x-3 my-3.5 ${centered ? 'justify-center' : 'justify-start'}`}>
        <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-pitambara-400 to-transparent" />
        <span className="text-pitambara-400 text-sm">✦ ॐ ✦</span>
        <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-pitambara-400 to-transparent" />
      </div>

      {subtitle && (
        <p className="max-w-2xl text-xs sm:text-sm md:text-base text-pitambara-200/80 leading-relaxed font-sans mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};
