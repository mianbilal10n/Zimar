import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

export const AboutSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="w-full bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photography Column with Arch Mask & Antique-Gold Frame */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative p-3 sm:p-4 border border-[#B8963E]/45 bg-[#FFFFFF]">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F6F4EF]">
                <img
                  src={BUSINESS_CONFIG.images.aboutTablescape}
                  alt="Editorial Pakistani wedding reception tablescape with porcelain, brass taper candles, and cream roses"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              {/* Delicate architectural corner line art */}
              <svg
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-5 -right-5 w-20 h-20 text-[#B8963E]/55 pointer-events-none"
                viewBox="0 0 80 80"
                fill="none"
              >
                <path d="M79 1V79H1" stroke="currentColor" strokeWidth="1" />
                <path d="M68 18V68H18" stroke="currentColor" strokeWidth="0.75" />
              </svg>
            </div>
          </motion.div>

          {/* Editorial Storytelling Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <p
              className={`text-[#B8963E] ${
                lang === 'ur'
                  ? 'font-urdu text-base'
                  : 'font-sans-body text-xs tracking-[0.22em] uppercase font-medium'
              }`}
            >
              {t.about.eyebrow}
            </p>

            <h2
              className={`mt-3 text-[#0A0A0A] text-balance ${
                lang === 'ur'
                  ? 'font-urdu text-3xl sm:text-4xl leading-[1.8] font-semibold'
                  : 'font-display text-3xl sm:text-5xl leading-[1.12] font-medium'
              }`}
            >
              {t.about.heading}
            </h2>

            <div className="mt-5 w-16 h-px bg-[#B8963E]" aria-hidden="true" />

            <p
              className={`mt-6 text-[#6B6B6B] ${
                lang === 'ur'
                  ? 'font-urdu text-base leading-loose'
                  : 'font-sans-body text-[15px] sm:text-base leading-[1.75]'
              }`}
            >
              {t.about.p1}
            </p>

            <p
              className={`mt-4 text-[#6B6B6B] ${
                lang === 'ur'
                  ? 'font-urdu text-base leading-loose'
                  : 'font-sans-body text-[15px] sm:text-base leading-[1.75]'
              }`}
            >
              {t.about.p2}
            </p>

            {/* Three refined editorial pillars separated by hairline borders */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#E5E2DA]">
              {t.about.pillars.map((pillar, i) => (
                <div key={i}>
                  <h3
                    className={`text-[#0A0A0A] ${
                      lang === 'ur'
                        ? 'font-urdu text-base font-semibold'
                        : 'font-editorial text-base font-medium'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-[#6B6B6B] ${
                      lang === 'ur'
                        ? 'font-urdu text-xs leading-relaxed'
                        : 'font-sans-body text-xs leading-relaxed'
                    }`}
                  >
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <WhatsAppButton
                context="general"
                source="about_section"
                variant="dark"
                size="md"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
