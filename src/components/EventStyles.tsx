import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SIGNATURE_EVENT_STYLES, EventStyleItem } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

interface EventStylesProps {
  onSelectStyleForPlanner: (styleTitle: string) => void;
}

export const EventStyles: React.FC<EventStylesProps> = ({ onSelectStyleForPlanner }) => {
  const { t, lang, isRtl } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStyle = SIGNATURE_EVENT_STYLES[activeIndex];
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const renderStyleMeta = (style: EventStyleItem) => {
    const title = lang === 'ur' ? style.titleUrdu : style.title;
    const subtitle = lang === 'ur' ? style.subtitleUrdu : style.subtitle;
    const desc = lang === 'ur' ? style.descriptionUrdu : style.description;
    const palette = lang === 'ur' ? style.paletteNotesUrdu : style.paletteNotes;
    const alt = lang === 'ur' ? style.imageAltUrdu : style.imageAlt;
    return { title, subtitle, desc, palette, alt };
  };

  const active = renderStyleMeta(activeStyle);

  return (
    <section
      id="styles"
      className="w-full bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p
            className={`text-[#B8963E] ${
              lang === 'ur'
                ? 'font-urdu text-base'
                : 'font-sans-body text-xs tracking-[0.22em] uppercase font-medium'
            }`}
          >
            {t.styles.eyebrow}
          </p>
          <h2
            className={`mt-3 text-[#0A0A0A] text-balance ${
              lang === 'ur'
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8] font-semibold'
                : 'font-display text-3xl sm:text-5xl leading-[1.12] font-medium'
            }`}
          >
            {t.styles.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] ${
              lang === 'ur'
                ? 'font-urdu text-sm leading-loose'
                : 'font-sans-body text-[15px] leading-relaxed'
            }`}
          >
            {t.styles.subheading}
          </p>
        </div>

        {/* Desktop Interactive Editorial Tabs + Large Preview */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 mt-12 items-stretch">
          {/* Left selector tabs */}
          <div className="lg:col-span-5 flex flex-col justify-between border-t border-[#E5E2DA]">
            {SIGNATURE_EVENT_STYLES.map((style, idx) => {
              const meta = renderStyleMeta(style);
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`w-full text-start py-6 px-5 border-b border-[#E5E2DA] transition-colors cursor-pointer flex items-start justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E] ${
                    isSelected ? 'bg-[#FFFFFF]' : 'bg-transparent hover:bg-[#F6F4EF]/80'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm text-[#B8963E] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3
                        className={`text-[#0A0A0A] ${
                          lang === 'ur'
                            ? 'font-urdu text-xl font-semibold'
                            : 'font-editorial text-2xl font-medium'
                        }`}
                      >
                        {meta.title}
                      </h3>
                    </div>
                    <p
                      className={`mt-1.5 text-[#6B6B6B] ${
                        lang === 'ur' ? 'font-urdu text-xs' : 'font-sans-body text-xs tracking-wide'
                      }`}
                    >
                      {meta.subtitle}
                    </p>
                  </div>

                  <span
                    className={`mt-1 w-2 h-2 rotate-45 transition-colors shrink-0 ${
                      isSelected ? 'bg-[#B8963E]' : 'border border-[#B8963E]/50'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right active visual editorial showcase */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E2DA] p-6 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStyle.id}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col h-full justify-between"
              >
                <div className="relative aspect-[16/10] bg-[#F6F4EF] overflow-hidden">
                  <img
                    src={activeStyle.image}
                    alt={active.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3
                      className={`text-[#0A0A0A] ${
                        lang === 'ur'
                          ? 'font-urdu text-2xl font-semibold'
                          : 'font-display text-3xl font-medium'
                      }`}
                    >
                      {active.title}
                    </h3>
                    <span
                      className={`text-[#B8963E] ${
                        lang === 'ur'
                          ? 'font-urdu text-xs'
                          : 'font-sans-body text-xs tracking-[0.12em] uppercase'
                      }`}
                    >
                      {active.palette}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-[#6B6B6B] ${
                      lang === 'ur'
                        ? 'font-urdu text-sm leading-loose'
                        : 'font-sans-body text-[15px] leading-relaxed'
                    }`}
                  >
                    {active.desc}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectStyleForPlanner(activeStyle.title)}
                      className={`inline-flex items-center gap-2 text-[#0A0A0A] hover:text-[#B8963E] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        lang === 'ur'
                          ? 'font-urdu text-sm'
                          : 'font-sans-body text-xs tracking-[0.14em] uppercase font-medium'
                      }`}
                    >
                      <span>{t.cta.exploreStyle}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </button>

                    <WhatsAppButton
                      context="style"
                      detail={active.title}
                      source={`style_${activeStyle.id}`}
                      variant="primary"
                      size="md"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / Tablet Stacked Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 lg:hidden">
          {SIGNATURE_EVENT_STYLES.map((style) => {
            const meta = renderStyleMeta(style);
            return (
              <article
                key={style.id}
                className="bg-[#FFFFFF] border border-[#E5E2DA] flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] bg-[#F6F4EF] overflow-hidden">
                  <img
                    src={style.image}
                    alt={meta.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p
                      className={`text-[#B8963E] ${
                        lang === 'ur'
                          ? 'font-urdu text-xs'
                          : 'font-sans-body text-[11px] tracking-[0.14em] uppercase'
                      }`}
                    >
                      {meta.palette}
                    </p>
                    <h3
                      className={`mt-1.5 text-[#0A0A0A] ${
                        lang === 'ur'
                          ? 'font-urdu text-xl font-semibold'
                          : 'font-editorial text-2xl font-medium'
                      }`}
                    >
                      {meta.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-[#6B6B6B] ${
                        lang === 'ur'
                          ? 'font-urdu text-sm leading-loose'
                          : 'font-sans-body text-sm leading-relaxed'
                      }`}
                    >
                      {meta.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectStyleForPlanner(style.title)}
                      className={`inline-flex items-center gap-1.5 text-[#0A0A0A] hover:text-[#B8963E] cursor-pointer ${
                        lang === 'ur'
                          ? 'font-urdu text-sm'
                          : 'font-sans-body text-xs tracking-[0.14em] uppercase font-medium'
                      }`}
                    >
                      <span>{t.cta.exploreStyle}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </button>

                    <WhatsAppButton
                      context="style"
                      detail={meta.title}
                      source={`style_mobile_${style.id}`}
                      variant="primary"
                      size="sm"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p
          className={`mt-6 text-[#6B6B6B] ${
            lang === 'ur' ? 'font-urdu text-xs' : 'font-sans-body text-xs italic'
          }`}
        >
          {t.styles.editableNote}
        </p>
      </div>
    </section>
  );
};
