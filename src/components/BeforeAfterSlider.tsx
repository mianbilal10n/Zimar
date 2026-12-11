import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const BeforeAfterSlider: React.FC = () => {
  const { t, lang } = useLanguage();
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(Math.round(clamped));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <section
      id="transformation"
      className="w-full bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p
            className={`text-[#B8963E] ${
              lang === 'ur'
                ? 'font-urdu text-base'
                : 'font-sans-body text-xs tracking-[0.22em] uppercase font-medium'
            }`}
          >
            {t.beforeAfter.eyebrow}
          </p>
          <h2
            className={`mt-3 text-[#0A0A0A] text-balance ${
              lang === 'ur'
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8] font-semibold'
                : 'font-display text-3xl sm:text-5xl leading-[1.12] font-medium'
            }`}
          >
            {t.beforeAfter.heading}
          </h2>
          <p
            className={`mt-4 text-[#6B6B6B] ${
              lang === 'ur'
                ? 'font-urdu text-sm leading-loose'
                : 'font-sans-body text-[15px] leading-relaxed'
            }`}
          >
            {t.beforeAfter.subheading}
          </p>
        </div>

        {/* Interactive Comparison Frame */}
        <div className="mt-12 bg-[#FFFFFF] border border-[#E5E2DA] p-3 sm:p-4">
          <div
            ref={containerRef}
            dir="ltr"
            role="slider"
            tabIndex={0}
            aria-label={t.beforeAfter.ariaLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={position}
            onKeyDown={handleKeyDown}
            onPointerDown={(e) => {
              setIsDragging(true);
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDragging) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => setIsDragging(false)}
            onPointerCancel={() => setIsDragging(false)}
            className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E]"
          >
            {/* Right Side: Transformed Decorated Venue */}
            <img
              src={BUSINESS_CONFIG.images.venueAfter}
              alt="Luxury banquet hall pavilion transformed with floral arches, silk canopies, and chandeliers"
              referrerPolicy="no-referrer"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Left Side: Empty Venue clipped via clip-path so proportions match identically */}
            <div
              className="absolute inset-0 w-full h-full"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={BUSINESS_CONFIG.images.venueBefore}
                alt="Empty banquet hall pavilion before wedding decoration"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Subtle Labels */}
            <span
              className={`absolute top-4 left-4 px-3 py-1.5 bg-[#0A0A0A]/80 text-[#FAF8F3] pointer-events-none ${
                lang === 'ur'
                  ? 'font-urdu text-xs'
                  : 'font-sans-body text-[11px] tracking-[0.14em] uppercase'
              }`}
            >
              {t.beforeAfter.beforeLabel}
            </span>
            <span
              className={`absolute top-4 right-4 px-3 py-1.5 bg-[#B8963E]/90 text-[#FFFFFF] pointer-events-none ${
                lang === 'ur'
                  ? 'font-urdu text-xs'
                  : 'font-sans-body text-[11px] tracking-[0.14em] uppercase'
              }`}
            >
              {t.beforeAfter.afterLabel}
            </span>

            {/* Vertical Divider & Drag Handle */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 w-0.5 bg-[#FAF8F3] shadow-[0_0_12px_rgba(0,0,0,0.45)] pointer-events-none"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF8F3] border-2 border-[#B8963E] shadow-lg flex items-center justify-center text-[#0A0A0A]">
                <MoveHorizontal className="w-5 h-5 text-[#B8963E]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
