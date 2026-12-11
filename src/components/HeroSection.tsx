import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

const HERO_SLIDES = [
  {
    src: BUSINESS_CONFIG.images.heroStage,
    alt: 'Luxury Pakistani wedding reception stage with ivory floral arches and glowing chandeliers',
  },
  {
    src: BUSINESS_CONFIG.images.heroMehndi,
    alt: 'Vibrant traditional Pakistani Mehndi courtyard celebration with marigold garlands and brass lanterns',
  },
  {
    src: BUSINESS_CONFIG.images.heroNikkah,
    alt: 'Serene daylight Nikkah ceremony pavilion draped in sheer ivory organza and white florals',
  },
];

const GOLD_PARTICLES = [
  { left: '14%', top: '24%', size: 4, delay: 0, duration: 7 },
  { left: '28%', top: '68%', size: 3, delay: 1.2, duration: 8 },
  { left: '46%', top: '18%', size: 5, delay: 0.6, duration: 6.5 },
  { left: '66%', top: '30%', size: 3, delay: 2, duration: 7.5 },
  { left: '78%', top: '72%', size: 4, delay: 0.9, duration: 8.5 },
  { left: '88%', top: '42%', size: 3, delay: 1.8, duration: 7 },
];

export const HeroSection: React.FC = () => {
  const { t, lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden bg-[#0A0A0A] text-[#FAF8F3]"
    >
      {/* Background crossfading photography with desktop-only gentle parallax */}
      <motion.div
        aria-hidden="true"
        style={isDesktop && !prefersReduced ? { y: parallaxY } : undefined}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[activeSlide].src}
            src={HERO_SLIDES[activeSlide].src}
            alt={HERO_SLIDES[activeSlide].alt}
            referrerPolicy="no-referrer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>
      </motion.div>

      {/* Measured contrast scrim + soft warm bokeh radial depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/75 via-[#0A0A0A]/58 to-[#0A0A0A]/80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(212, 180, 92, 0.14) 0%, rgba(10, 10, 10, 0.35) 55%, rgba(10, 10, 10, 0.65) 100%)',
        }}
      />

      {/* Subtle gold particles & soft bokeh lighting on desktop */}
      {!prefersReduced && isDesktop && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {GOLD_PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              className="absolute rounded-full bg-[#D4B45C]/45 blur-[0.5px]"
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={{
                y: [-8, 8, -8],
                opacity: [0.2, 0.65, 0.2],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* STRICTLY CENTER-ALIGNED HERO CONTENT ON ALL VIEWPORTS */}
      <div className="relative z-10 w-full max-w-[920px] mx-auto px-5 sm:px-8 py-16 sm:py-24 flex flex-col items-center justify-center text-center">
        {/* Small uppercase editorial labels */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className={`text-[#D4B45C] text-center ${
            lang === 'ur'
              ? 'font-urdu text-sm sm:text-base'
              : 'font-sans-body text-[11px] sm:text-xs tracking-[0.26em] uppercase font-medium'
          }`}
        >
          {t.hero.kicker}
        </motion.p>

        {/* Fine antique-gold hairline divider */}
        <motion.div
          initial={prefersReduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-5 mb-6 w-16 h-px bg-[#D4B45C]/70 mx-auto"
          aria-hidden="true"
        />

        {/* Centered Headline */}
        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className={`text-center text-[#FAF8F3] text-balance max-w-4xl mx-auto ${
            lang === 'ur'
              ? 'font-urdu text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.9]'
              : 'font-display font-medium text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.08] tracking-[-0.01em]'
          }`}
        >
          {t.hero.headlineLead}
          <span className={lang === 'ur' ? 'text-[#D4B45C]' : 'italic font-normal text-[#D4B45C]'}>
            {t.hero.headlineHighlight}
          </span>
        </motion.h1>

        {/* Centered Supporting Text */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className={`mt-6 text-center text-[#FAF8F3]/88 max-w-2xl mx-auto ${
            lang === 'ur'
              ? 'font-urdu text-base sm:text-lg leading-loose'
              : 'font-sans-body text-[15px] sm:text-[17px] leading-[1.7] font-light'
          }`}
        >
          {t.hero.subtext}
        </motion.p>

        {/* Centered Urdu Accent */}
        <motion.p
          dir="rtl"
          lang="ur"
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38 }}
          className="mt-5 text-center font-urdu text-lg sm:text-xl text-[#D4B45C] leading-loose"
        >
          {t.hero.urduAccent}
        </motion.p>

        {/* Centered Dual Action Buttons */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.48 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#services"
            className={`w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-[#FAF8F3]/50 bg-[#FAF8F3]/10 backdrop-blur-sm text-[#FAF8F3] hover:bg-[#FAF8F3] hover:text-[#0A0A0A] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B45C] ${
              lang === 'ur'
                ? 'font-urdu text-sm leading-none py-3'
                : 'font-sans-body text-xs tracking-[0.18em] uppercase font-medium'
            }`}
          >
            {t.cta.exploreServices}
          </a>

          <WhatsAppButton
            context="general"
            source="hero"
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
          />
        </motion.div>

        {/* Subtle Slide Indicators */}
        <div className="mt-10 flex items-center justify-center gap-2.5" aria-label="Hero photograph slides">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`View hero scene ${idx + 1}`}
              aria-current={activeSlide === idx ? 'true' : 'false'}
              className={`h-1.5 transition-all duration-300 cursor-pointer ${
                activeSlide === idx ? 'w-8 bg-[#D4B45C]' : 'w-2.5 bg-[#FAF8F3]/40 hover:bg-[#FAF8F3]/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#marquee"
        aria-label={t.hero.scroll}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#FAF8F3]/70 hover:text-[#D4B45C] transition-colors"
      >
        <span className="text-[10px] tracking-[0.24em] uppercase hidden sm:block font-sans-body">
          {t.hero.scroll}
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};
