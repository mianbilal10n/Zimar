import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

/**
 * Testimonials carousel renders only when genuine verified client reviews
 * are added to BUSINESS_CONFIG.testimonials.
 */
export const Testimonials: React.FC = () => {
  const { lang } = useLanguage();
  const [index, setIndex] = useState(0);
  const items = BUSINESS_CONFIG.testimonials;

  if (items.length === 0) {
    return null;
  }

  const current = items[index];
  const name = lang === 'ur' ? current.customerNameUrdu : current.customerName;
  const review = lang === 'ur' ? current.reviewUrdu : current.review;
  const eventType = lang === 'ur' ? current.eventTypeUrdu : current.eventType;

  return (
    <section
      id="testimonials"
      className="w-full bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center">
        <p className="font-sans-body text-xs tracking-[0.22em] uppercase text-[#B8963E] font-medium">
          {lang === 'ur' ? 'کلائنٹس کے تاثرات' : 'Client Words'}
        </p>

        <div className="mt-8 bg-[#FFFFFF] border border-[#E5E2DA] p-8 sm:p-12">
          <div className="flex justify-center gap-1 text-[#B8963E]" aria-label={`Rated ${current.rating} out of 5`}>
            {Array.from({ length: Math.min(5, Math.max(1, current.rating)) }).map((_, idx) => (
              <Star key={idx} className="w-4 h-4 fill-[#B8963E]" />
            ))}
          </div>

          <blockquote className="mt-6 font-editorial italic text-xl sm:text-2xl text-[#0A0A0A] leading-relaxed">
            “{review}”
          </blockquote>

          <div className="mt-6 text-sm text-[#6B6B6B]">
            <span className="font-medium text-[#0A0A0A]">{name}</span>
            <span aria-hidden="true"> · </span>
            <span>{eventType}</span>
          </div>

          {items.length > 1 && (
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
                aria-label="Previous testimonial"
                className="p-2 border border-[#E5E2DA] hover:border-[#B8963E]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % items.length)}
                aria-label="Next testimonial"
                className="p-2 border border-[#E5E2DA] hover:border-[#B8963E]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
