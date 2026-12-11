import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const MarqueeSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const words = t.marquee;

  const renderTrack = (prefix: string) =>
    words.map((word, idx) => {
      const isOutlined = idx % 2 === 1;
      return (
        <span key={`${prefix}-${idx}`} className="inline-flex items-center gap-8 sm:gap-12 shrink-0">
          <span
            className={`${
              lang === 'ur'
                ? 'font-urdu text-2xl sm:text-4xl py-2'
                : 'font-display text-3xl sm:text-5xl lg:text-6xl tracking-[0.12em] uppercase'
            } ${
              isOutlined
                ? lang === 'ur'
                  ? 'text-[#B8963E]'
                  : 'text-stroke-gold font-normal italic'
                : 'text-[#0A0A0A] font-medium'
            }`}
          >
            {word}
          </span>
          <span className="w-2 h-2 rotate-45 border border-[#B8963E] shrink-0" aria-hidden="true" />
        </span>
      );
    });

  return (
    <section
      id="marquee"
      aria-label="Celebration occasions"
      className="marquee-wrapper w-full bg-[#F6F4EF] border-y border-[#E5E2DA] py-6 sm:py-8 overflow-hidden select-none"
    >
      <div className="flex w-max animate-marquee items-center gap-8 sm:gap-12">
        <div className="flex items-center gap-8 sm:gap-12 shrink-0">{renderTrack('a')}</div>
        <div className="flex items-center gap-8 sm:gap-12 shrink-0" aria-hidden="true">
          {renderTrack('b')}
        </div>
      </div>
    </section>
  );
};
