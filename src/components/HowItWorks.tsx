import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const HowItWorks: React.FC = () => {
  const { t, lang } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="w-full bg-[#0A0A0A] text-[#FAF8F3] py-20 sm:py-28 border-b border-[#FAF8F3]/10"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p
            className={`text-[#D4B45C] ${
              lang === 'ur'
                ? 'font-urdu text-base'
                : 'font-sans-body text-xs tracking-[0.22em] uppercase font-medium'
            }`}
          >
            {t.howItWorks.eyebrow}
          </p>
          <h2
            className={`mt-3 text-[#FAF8F3] text-balance ${
              lang === 'ur'
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8] font-semibold'
                : 'font-display text-3xl sm:text-5xl leading-[1.12] font-medium'
            }`}
          >
            {t.howItWorks.heading}
          </h2>
        </div>

        {/* 4 Steps Connected by Delicate Gold Line */}
        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[#B8963E]/70 to-transparent"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
            {t.howItWorks.steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex flex-col items-center text-center px-3"
              >
                <div className="w-14 h-14 border border-[#B8963E] bg-[#0A0A0A] flex items-center justify-center relative z-10">
                  <span className="font-display text-xl text-[#D4B45C] tabular-nums">
                    {step.num}
                  </span>
                </div>

                <h3
                  className={`mt-6 text-[#FAF8F3] ${
                    lang === 'ur'
                      ? 'font-urdu text-xl font-semibold'
                      : 'font-editorial text-xl font-medium'
                  }`}
                >
                  {step.title}
                </h3>

                <p
                  className={`mt-2.5 text-[#FAF8F3]/75 max-w-xs ${
                    lang === 'ur'
                      ? 'font-urdu text-sm leading-loose'
                      : 'font-sans-body text-sm leading-relaxed'
                  }`}
                >
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
