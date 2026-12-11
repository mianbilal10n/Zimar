import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { ZIMAR_FAQS } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const FAQSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(ZIMAR_FAQS[0].id);

  return (
    <section
      id="faq"
      className="w-full bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p
            className={`text-[#B8963E] ${
              lang === 'ur'
                ? 'font-urdu text-base'
                : 'font-sans-body text-xs tracking-[0.22em] uppercase font-medium'
            }`}
          >
            {t.faq.eyebrow}
          </p>
          <h2
            className={`mt-3 text-[#0A0A0A] text-balance ${
              lang === 'ur'
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8] font-semibold'
                : 'font-display text-3xl sm:text-5xl leading-[1.12] font-medium'
            }`}
          >
            {t.faq.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] ${
              lang === 'ur'
                ? 'font-urdu text-sm leading-loose'
                : 'font-sans-body text-[15px] leading-relaxed'
            }`}
          >
            {t.faq.subheading}
          </p>
        </div>

        <div className="mt-12 border-t border-[#E5E2DA]">
          {ZIMAR_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const question = lang === 'ur' ? faq.questionUrdu : faq.question;
            const answer = lang === 'ur' ? faq.answerUrdu : faq.answer;

            return (
              <div key={faq.id} className="border-b border-[#E5E2DA]">
                <button
                  type="button"
                  id={`faq-btn-${faq.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-start cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E]"
                >
                  <span
                    className={`text-[#0A0A0A] group-hover:text-[#B8963E] transition-colors ${
                      lang === 'ur'
                        ? 'font-urdu text-lg font-medium'
                        : 'font-editorial text-lg sm:text-xl font-medium'
                    }`}
                  >
                    {question}
                  </span>
                  <span className="w-8 h-8 border border-[#E5E2DA] group-hover:border-[#B8963E] flex items-center justify-center text-[#B8963E] shrink-0 transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p
                        className={`pb-6 text-[#6B6B6B] max-w-3xl ${
                          lang === 'ur'
                            ? 'font-urdu text-sm leading-loose'
                            : 'font-sans-body text-[15px] leading-relaxed'
                        }`}
                      >
                        {answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
