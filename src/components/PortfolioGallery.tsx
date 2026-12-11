import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

interface PortfolioGalleryProps {
  activeCategory: PortfolioCategory;
  onCategoryChange: (cat: PortfolioCategory) => void;
}

const CATEGORY_LABELS_URDU: Record<PortfolioCategory, string> = {
  All: 'تمام',
  Weddings: 'شادیاں',
  Mehndi: 'مہندی',
  Mayun: 'مایوں',
  Nikkah: 'نکاح',
  Barat: 'بارات',
  Walima: 'ولیمہ',
  Engagement: 'منگنی',
  Birthdays: 'سالگرہ',
  'Floral Decoration': 'پھولوں کی آرائش',
  'Corporate Events': 'کارپوریٹ تقریبات',
  'Other Celebrations': 'دیگر تقریبات',
};

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  const { t, lang, isRtl } = useLanguage();
  const prefersReduced = useReducedMotion();
  const desktopRailRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeCategory]);

  // Accessible keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const scrollDesktopRail = (direction: 'prev' | 'next') => {
    const el = desktopRailRef.current;
    if (!el) return;
    const delta = direction === 'next' ? 460 : -460;
    el.scrollBy({ left: isRtl ? -delta : delta, behavior: 'smooth' });
  };

  const activeLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="portfolio"
      className="w-full bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p
              className={`text-[#B8963E] ${
                lang === 'ur'
                  ? 'font-urdu text-base'
                  : 'font-sans-body text-xs tracking-[0.22em] uppercase font-medium'
              }`}
            >
              {t.portfolio.eyebrow}
            </p>
            <h2
              className={`mt-3 text-[#0A0A0A] text-balance ${
                lang === 'ur'
                  ? 'font-urdu text-3xl sm:text-4xl leading-[1.8] font-semibold'
                  : 'font-display text-3xl sm:text-5xl leading-[1.12] font-medium'
              }`}
            >
              {t.portfolio.heading}
            </h2>
            <p
              className={`mt-3 text-[#6B6B6B] ${
                lang === 'ur'
                  ? 'font-urdu text-sm leading-loose'
                  : 'font-sans-body text-sm sm:text-[15px] leading-relaxed'
              }`}
            >
              {t.portfolio.subheading}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <WhatsAppButton
              context="gallery"
              detail={
                lang === 'ur' ? CATEGORY_LABELS_URDU[activeCategory] : activeCategory
              }
              source={`portfolio_category_${activeCategory}`}
              variant="outline"
              size="md"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mt-9 flex flex-wrap items-center gap-2 pb-6 border-b border-[#E5E2DA]"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const selected = activeCategory === category;
            const label = lang === 'ur' ? CATEGORY_LABELS_URDU[category] : category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => onCategoryChange(category)}
                className={`px-3.5 py-2 border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E] ${
                  selected
                    ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#FAF8F3]'
                    : 'border-[#E5E2DA] bg-[#FFFFFF] text-[#6B6B6B] hover:border-[#B8963E] hover:text-[#0A0A0A]'
                } ${
                  lang === 'ur'
                    ? 'font-urdu text-xs leading-none py-2.5'
                    : 'font-sans-body text-xs tracking-[0.08em] uppercase'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Desktop Horizontal Editorial Portfolio Experience */}
        <div className="hidden lg:block mt-10 relative">
          <div className="flex items-center justify-end gap-2 mb-4">
            <button
              type="button"
              onClick={() => scrollDesktopRail('prev')}
              aria-label="Scroll gallery left"
              className="p-2.5 border border-[#E5E2DA] bg-[#FFFFFF] text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollDesktopRail('next')}
              aria-label="Scroll gallery right"
              className="p-2.5 border border-[#E5E2DA] bg-[#FFFFFF] text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div
            ref={desktopRailRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          >
            {filteredItems.map((item, idx) => {
              const title = lang === 'ur' ? item.titleUrdu : item.title;
              const caption = lang === 'ur' ? item.captionUrdu : item.caption;
              const alt = lang === 'ur' ? item.imageAltUrdu : item.imageAlt;
              const catLabel = lang === 'ur' ? CATEGORY_LABELS_URDU[item.category] : item.category;

              return (
                <motion.article
                  key={item.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35 }}
                  className="snap-start shrink-0 w-[410px] bg-[#FFFFFF] border border-[#E5E2DA] flex flex-col justify-between group"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative aspect-[4/3] w-full bg-[#F6F4EF] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B8963E]"
                    aria-label={`Open ${title} preview`}
                  >
                    <img
                      src={item.image}
                      alt={alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: item.imagePosition || 'center center' }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3 right-3 p-2 bg-[#0A0A0A]/75 text-[#FAF8F3] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[#B8963E]">
                        {catLabel} · {t.portfolio.referenceBadge}
                      </p>
                      <h3
                        className={`mt-1.5 text-[#0A0A0A] ${
                          lang === 'ur'
                            ? 'font-urdu text-lg font-semibold'
                            : 'font-editorial text-xl font-medium'
                        }`}
                      >
                        {title}
                      </h3>
                      <p
                        className={`mt-1.5 text-[#6B6B6B] ${
                          lang === 'ur' ? 'font-urdu text-xs leading-relaxed' : 'font-sans-body text-xs leading-relaxed'
                        }`}
                      >
                        {caption}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Masonry Gallery */}
        <div className="lg:hidden mt-8 columns-1 sm:columns-2 gap-5 space-y-5">
          {filteredItems.map((item, idx) => {
            const title = lang === 'ur' ? item.titleUrdu : item.title;
            const caption = lang === 'ur' ? item.captionUrdu : item.caption;
            const alt = lang === 'ur' ? item.imageAltUrdu : item.imageAlt;
            const catLabel = lang === 'ur' ? CATEGORY_LABELS_URDU[item.category] : item.category;

            return (
              <article
                key={item.id}
                className="break-inside-avoid bg-[#FFFFFF] border border-[#E5E2DA] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`relative w-full ${item.aspectClass} bg-[#F6F4EF] overflow-hidden block cursor-pointer`}
                  aria-label={`Open ${title} preview`}
                >
                  <img
                    src={item.image}
                    alt={alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: item.imagePosition || 'center center' }}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="p-4">
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#B8963E]">
                    {catLabel} · {t.portfolio.referenceBadge}
                  </p>
                  <h3
                    className={`mt-1 text-[#0A0A0A] ${
                      lang === 'ur'
                        ? 'font-urdu text-lg font-semibold'
                        : 'font-editorial text-lg font-medium'
                    }`}
                  >
                    {title}
                  </h3>
                  <p
                    className={`mt-1 text-[#6B6B6B] ${
                      lang === 'ur' ? 'font-urdu text-xs leading-relaxed' : 'font-sans-body text-xs leading-relaxed'
                    }`}
                  >
                    {caption}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Accessible Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ur' ? activeLightboxItem.titleUrdu : activeLightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/94 flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between text-[#FAF8F3]">
              <span className="font-sans-body text-xs tracking-[0.18em] uppercase text-[#D4B45C] tabular-nums">
                {lightboxIndex + 1} / {filteredItems.length} ·{' '}
                {lang === 'ur'
                  ? CATEGORY_LABELS_URDU[activeLightboxItem.category]
                  : activeLightboxItem.category}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.portfolio.lightboxClose}
                className="p-2.5 border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image + Controls */}
            <div className="relative flex-1 flex items-center justify-center my-4 max-h-[72vh]">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-0 sm:left-4 z-10 p-3 bg-[#0A0A0A]/80 border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <img
                src={activeLightboxItem.image}
                alt={
                  lang === 'ur'
                    ? activeLightboxItem.imageAltUrdu
                    : activeLightboxItem.imageAlt
                }
                referrerPolicy="no-referrer"
                className="max-h-[70vh] max-w-full object-contain border border-[#FAF8F3]/15"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                }
                aria-label="Next image"
                className="absolute right-0 sm:right-4 z-10 p-3 bg-[#0A0A0A]/80 border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Caption + WhatsApp CTA */}
            <div className="max-w-3xl mx-auto w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#FAF8F3]/15 pt-4 text-[#FAF8F3]">
              <div>
                <h3
                  className={
                    lang === 'ur'
                      ? 'font-urdu text-lg font-semibold'
                      : 'font-editorial text-xl font-medium'
                  }
                >
                  {lang === 'ur' ? activeLightboxItem.titleUrdu : activeLightboxItem.title}
                </h3>
                <p
                  className={`text-[#FAF8F3]/75 mt-1 ${
                    lang === 'ur' ? 'font-urdu text-xs' : 'font-sans-body text-xs'
                  }`}
                >
                  {lang === 'ur'
                    ? activeLightboxItem.captionUrdu
                    : activeLightboxItem.caption}
                </p>
              </div>
              <WhatsAppButton
                context="gallery"
                detail={
                  lang === 'ur'
                    ? CATEGORY_LABELS_URDU[activeLightboxItem.category]
                    : activeLightboxItem.category
                }
                source="portfolio_lightbox"
                variant="primary"
                size="sm"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
