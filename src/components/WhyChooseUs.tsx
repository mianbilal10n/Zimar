import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CalendarCheck,
  Compass,
  Eye,
  Layers,
  Palette,
  SlidersHorizontal,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [Compass, Palette, Eye, Layers, SlidersHorizontal, CalendarCheck];

export const WhyChooseUs: React.FC = () => {
  const { t, lang } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      className="w-full bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p
            className={`text-[#B8963E] ${
              lang === 'ur'
                ? 'font-urdu text-base'
                : 'font-sans-body text-xs tracking-[0.22em] uppercase font-medium'
            }`}
          >
            {t.whyChoose.eyebrow}
          </p>
          <h2
            className={`mt-3 text-[#0A0A0A] text-balance ${
              lang === 'ur'
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8] font-semibold'
                : 'font-display text-3xl sm:text-5xl leading-[1.12] font-medium'
            }`}
          >
            {t.whyChoose.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {t.whyChoose.points.map((point, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={point.title}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="bg-[#FFFFFF] border border-[#E5E2DA] p-7 sm:p-8 transition-colors duration-200 hover:border-[#B8963E]/70"
              >
                <div className="w-10 h-10 border border-[#B8963E]/40 bg-[#FAF8F3] flex items-center justify-center text-[#B8963E]">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>

                <h3
                  className={`mt-5 text-[#0A0A0A] ${
                    lang === 'ur'
                      ? 'font-urdu text-xl font-semibold'
                      : 'font-editorial text-xl font-medium'
                  }`}
                >
                  {point.title}
                </h3>

                <p
                  className={`mt-2.5 text-[#6B6B6B] ${
                    lang === 'ur'
                      ? 'font-urdu text-sm leading-loose'
                      : 'font-sans-body text-sm leading-relaxed'
                  }`}
                >
                  {point.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
