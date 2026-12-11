import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

/**
 * InstagramSection stays hidden when no Instagram handle/URL is configured.
 * Does not simulate a live Instagram feed.
 */
export const InstagramSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const { enabled, handle, url } = BUSINESS_CONFIG.social.instagram;

  if (!enabled || !url) {
    return null;
  }

  const showcaseTiles = [
    BUSINESS_CONFIG.images.heroStage,
    BUSINESS_CONFIG.images.aboutTablescape,
    BUSINESS_CONFIG.images.heroNikkah,
    BUSINESS_CONFIG.images.heroMehndi,
  ];

  return (
    <section
      id="instagram"
      className="w-full bg-[#F6F4EF] py-20 sm:py-24 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-sans-body text-xs tracking-[0.22em] uppercase text-[#B8963E] font-medium">
              {handle || 'Instagram'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#0A0A0A] font-medium">
              {lang === 'ur' ? 'انسٹاگرام گیلری' : 'Visual Moments on Instagram'}
            </h2>
          </div>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors text-xs tracking-[0.16em] uppercase font-medium"
          >
            <span>{t.cta.followInstagram}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {showcaseTiles.map((src, idx) => (
            <a
              key={idx}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square bg-[#FFFFFF] border border-[#E5E2DA] overflow-hidden group"
            >
              <img
                src={src}
                alt={`Zimar celebration aesthetic tile ${idx + 1}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
