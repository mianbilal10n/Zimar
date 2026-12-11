import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { EVENT_SERVICES, ServiceItem } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

interface ServicesSectionProps {
  onExploreService: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onExploreService }) => {
  const { t, lang, isRtl } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [showAll, setShowAll] = useState(false);

  const confirmedServices = EVENT_SERVICES.filter((s) => s.confirmed);
  const visibleServices = showAll ? confirmedServices : confirmedServices.slice(0, 6);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="services"
      className="w-full bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#E5E2DA]">
          <div className="max-w-2xl">
            <p
              className={`text-[#B8963E] ${
                lang === 'ur'
                  ? 'font-urdu text-base'
                  : 'font-sans-body text-xs tracking-[0.22em] uppercase font-medium'
              }`}
            >
              {t.services.eyebrow}
            </p>
            <h2
              className={`mt-3 text-[#0A0A0A] text-balance ${
                lang === 'ur'
                  ? 'font-urdu text-3xl sm:text-4xl leading-[1.8] font-semibold'
                  : 'font-display text-3xl sm:text-5xl leading-[1.12] font-medium'
              }`}
            >
              {t.services.heading}
            </h2>
          </div>

          <p
            className={`max-w-md text-[#6B6B6B] ${
              lang === 'ur'
                ? 'font-urdu text-sm leading-loose'
                : 'font-sans-body text-sm sm:text-[15px] leading-relaxed'
            }`}
          >
            {t.services.subheading}
          </p>
        </div>

        {/* Asymmetrical Editorial Service Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8">
          {visibleServices.map((service, index) => {
            // Asymmetrical spans on desktop: pattern of 7/5, 5/7, 6/6, etc.
            const mod = index % 4;
            const colSpanClass =
              mod === 0
                ? 'lg:col-span-7'
                : mod === 1
                  ? 'lg:col-span-5'
                  : mod === 2
                    ? 'lg:col-span-5'
                    : 'lg:col-span-7';

            const title = lang === 'ur' ? service.titleUrdu : service.title;
            const desc = lang === 'ur' ? service.descriptionUrdu : service.description;
            const alt = lang === 'ur' ? service.imageAltUrdu : service.imageAlt;

            return (
              <motion.article
                key={service.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.25) }}
                className={`${colSpanClass} bg-[#FFFFFF] border border-[#E5E2DA] flex flex-col overflow-hidden group transition-colors duration-300 hover:border-[#B8963E]/70`}
              >
                {/* Service Image */}
                <div className="relative aspect-[16/10] bg-[#F6F4EF] overflow-hidden">
                  <img
                    src={service.image}
                    alt={alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: service.imagePosition || 'center center' }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>

                {/* Service Content */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3
                        className={`text-[#0A0A0A] ${
                          lang === 'ur'
                            ? 'font-urdu text-2xl font-semibold'
                            : 'font-editorial text-2xl font-medium'
                        }`}
                      >
                        {title}
                      </h3>
                      <span
                        className="font-display text-sm text-[#B8963E] tabular-nums shrink-0"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <p
                      className={`mt-3 text-[#6B6B6B] ${
                        lang === 'ur'
                          ? 'font-urdu text-sm leading-loose'
                          : 'font-sans-body text-sm leading-relaxed'
                      }`}
                    >
                      {desc}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 pt-5 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onExploreService(service)}
                      className={`inline-flex items-center gap-2 text-[#0A0A0A] hover:text-[#B8963E] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E] ${
                        lang === 'ur'
                          ? 'font-urdu text-sm'
                          : 'font-sans-body text-xs tracking-[0.14em] uppercase font-medium'
                      }`}
                    >
                      <span>{t.cta.exploreService}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </button>

                    <WhatsAppButton
                      context="service"
                      detail={title}
                      source={`service_${service.id}`}
                      variant="outline"
                      size="sm"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Expand / Collapse all confirmed services */}
        {confirmedServices.length > 6 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className={`px-8 py-3.5 border border-[#0A0A0A] bg-transparent text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E] ${
                lang === 'ur'
                  ? 'font-urdu text-sm leading-none py-3'
                  : 'font-sans-body text-xs tracking-[0.18em] uppercase font-medium'
              }`}
            >
              {showAll
                ? t.services.showLess
                : `${t.services.showAll} (${confirmedServices.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
